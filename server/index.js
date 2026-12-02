// PARCHE DE RED

const { fetch, Agent } = require("undici");

globalThis.fetch = (url, options = {}) =>
  fetch(url, {
    ...options,
    dispatcher: new Agent({
      connect: {
        timeout: 30000
      }
    })
  });


// IMPORTACIONES

require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");
const OpenAI = require("openai");

const Stripe = require("stripe");
const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY
);

// NUEVO
const uploadRoutes =
  require("./routes/upload");

const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");
const mammoth = require("mammoth");
const imageRoutes =
  require("./routes/imageRoutes");

  // ====================================================
// NASA EXPLORER
// ====================================================

const nasaRoutes = require("./routes/nasaRoutes");


// ====================================================
// CONFIG IA
// ====================================================

const MAX_RESPONSE_TOKENS = 300;

const MAX_MEMORY_TOKENS = 80;


// ====================================================
// EXPRESS
// ====================================================

const app = express();

app.use(express.json());
app.use(cors());

// NUEVO
app.use("/uploads", express.static("uploads"));

app.use(
  "/api/upload",
  uploadRoutes
);

app.use(
  "/api/images",
  imageRoutes
);

// ====================================================
// RUTAS NASA EXPLORER
// ====================================================

app.use(
  "/api/nasa",
  nasaRoutes
);

// ============================================================
// CONFIG OPENROUTER
// ============================================================
const OPENROUTER_API_KEY =
  process.env.OPENROUTER_API_KEY;

if (!OPENROUTER_API_KEY) {

  console.error(
    "âŒ No se encontrÃ³ OPENROUTER_API_KEY en .env"
  );

  process.exit(1);
}

const client = new OpenAI({

  baseURL: "https://openrouter.ai/api/v1",

  apiKey: OPENROUTER_API_KEY
});

console.log("ðŸ¤– SyntaxIA ACTIVADA");


/* ==================================================
   SYNTAXIA | CONFIGURACIÃ“N MYSQL
   DESARROLLO LOCAL + PRODUCCIÃ“N RAILWAY
================================================== */


const db = mysql.createConnection({

  host: (process.env.DB_HOST || "localhost").trim(),

  port: Number(process.env.DB_PORT || 3306),

  user: process.env.DB_USER || "root",

  password: process.env.DB_PASSWORD || "",

  database: process.env.DB_NAME || "syntaxia_db",

  charset: "utf8mb4",

  connectTimeout: 15000,

  ssl: process.env.DB_SSL_CA
    ? {
        ca: process.env.DB_SSL_CA,
        rejectUnauthorized: true
      }
    : undefined

});



db.connect((err) => {

  if (err) {

    console.error(
      "âŒ Error MySQL:",
      err
    );

    return;
  }

  console.log(
    "âœ… Conectado a MySQL (syntaxia_db)"
  );
});

// ============================================================
// CREAR CHAT
// ============================================================
// ============================================================
// CREAR CHAT
// ============================================================

app.post("/create-chat", (req, res) => {

  const {
    projectId = null,
    userId,
    title
  } = req.body;


  if (!userId) {

    return res.status(400).send({
      success: false,
      message: "Falta userId"
    });

  }


  const sql = `
    INSERT INTO chats
    (
      user_id,
      project_id,
      title
    )

    VALUES (?, ?, ?)
  `;


  db.query(
    sql,
    [
      userId,
      projectId || null,
      title || "Nuevo Chat"
    ],
    (err, result) => {

      if (err) {

        console.error(
          "âŒ Error creando chat:",
          err
        );

        return res.status(500).send({
          success: false,
          message:
            "Error creando el chat."
        });

      }


      return res.send({
        success: true,
        chatId: result.insertId
      });

    }
  );

});

// ============================================================
// OBTENER MENSAJES DE CHAT
// ============================================================
app.get("/messages/:chatId", (req, res) => {

  const chatId = req.params.chatId;

  db.query(
    `
    SELECT *
    FROM messages
    WHERE chat_id = ?
    ORDER BY id ASC
    `,
    [chatId],
    (err, result) => {

      if (err) {

        console.error(err);

        return res.send({
          success: false
        });
      }

const formattedMessages =
  result.map(msg => ({
    ...msg,
    attachments:
      msg.attachments
        ? JSON.parse(msg.attachments)
        : []
  }));

res.send({
  success: true,
  messages: formattedMessages
});
    }
  );
});

// ============================================================
// OBTENER CHATS POR PROYECTO
// ============================================================

app.get("/chats/:projectId", (req, res) => {

  const projectId =
    req.params.projectId;


  db.query(
    `
    SELECT
      id,
      project_id,
      title,
      last_message,
      created_at

    FROM chats

    WHERE project_id = ?

    ORDER BY created_at DESC
    `,
    [projectId],
    (err, result) => {

      if (err) {

        console.error(
          "âŒ Error obteniendo chats del proyecto:",
          err
        );

        return res.status(500).send({
          success: false,
          message:
            "Error obteniendo los chats del proyecto."
        });

      }


      return res.send({
        success: true,
        chats: result
      });

    }
  );

});


// ============================================================
// OBTENER HISTORIAL DE CHATS DEL USUARIO
// ============================================================

// ============================================================
// OBTENER HISTORIAL DE CHATS DEL USUARIO
// ============================================================

app.get("/user-chats/:userId", (req, res) => {

  const userId =
    req.params.userId;


  if (!userId) {

    return res.status(400).send({
      success: false,
      message: "Falta userId."
    });

  }


  db.query(
    `
    SELECT
      chats.id,
      chats.user_id,
      chats.project_id,
      chats.title,
      chats.last_message,
      chats.created_at,
      projects.name AS project_name

    FROM chats

    LEFT JOIN projects
      ON projects.id = chats.project_id

    WHERE chats.user_id = ?

    ORDER BY chats.created_at DESC
    `,
    [userId],
    (err, result) => {

      if (err) {

        console.error(
          "âŒ Error obteniendo historial de chats:",
          err
        );

        return res.status(500).send({
          success: false,
          message:
            "Error obteniendo historial de chats."
        });

      }


      return res.send({
        success: true,
        chats: result
      });

    }
  );

});


// ============================================================
// RENOMBRAR CHAT
// ============================================================

app.put("/rename-chat/:chatId", (req, res) => {

  const chatId =
    req.params.chatId;

  const {
    title
  } = req.body;


  if (
    !title ||
    !title.trim()
  ) {

    return res.status(400).send({
      success: false,
      message:
        "El nombre del chat es obligatorio."
    });

  }


  const cleanTitle =
    title
      .trim()
      .slice(0, 255);


  db.query(
    `
    UPDATE chats

    SET title = ?

    WHERE id = ?
    `,
    [
      cleanTitle,
      chatId
    ],
    (err, result) => {

      if (err) {

        console.error(
          "âŒ Error renombrando chat:",
          err
        );

        return res.status(500).send({
          success: false,
          message:
            "Error renombrando el chat."
        });

      }


      if (
        result.affectedRows === 0
      ) {

        return res.status(404).send({
          success: false,
          message:
            "Chat no encontrado."
        });

      }


      return res.send({
        success: true,
        message:
          "Chat renombrado correctamente.",
        chatId:
          Number(chatId),
        title:
          cleanTitle
      });

    }
  );

});


// ============================================================
// MOVER CHAT A OTRO PROYECTO
// ============================================================

app.put("/move-chat/:chatId", (req, res) => {

  const chatId =
    req.params.chatId;

  const {
    projectId
  } = req.body;


  if (!projectId) {

    return res.status(400).send({
      success: false,
      message:
        "Falta projectId."
    });

  }


  // ==========================================================
  // COMPROBAR QUE EL PROYECTO EXISTE
  // ==========================================================

  db.query(
    `
    SELECT
      id

    FROM projects

    WHERE id = ?

    LIMIT 1
    `,
    [projectId],
    (
      projectError,
      projectResult
    ) => {

      if (projectError) {

        console.error(
          "âŒ Error comprobando proyecto:",
          projectError
        );

        return res.status(500).send({
          success: false,
          message:
            "Error comprobando el proyecto."
        });

      }


      if (
        projectResult.length === 0
      ) {

        return res.status(404).send({
          success: false,
          message:
            "Proyecto no encontrado."
        });

      }


      // ======================================================
      // MOVER CHAT
      // ======================================================

      db.query(
        `
        UPDATE chats

        SET project_id = ?

        WHERE id = ?
        `,
        [
          projectId,
          chatId
        ],
        (
          chatError,
          chatResult
        ) => {

          if (chatError) {

            console.error(
              "âŒ Error moviendo chat:",
              chatError
            );

            return res.status(500).send({
              success: false,
              message:
                "Error moviendo el chat."
            });

          }


          if (
            chatResult.affectedRows === 0
          ) {

            return res.status(404).send({
              success: false,
              message:
                "Chat no encontrado."
            });

          }


          return res.send({
            success: true,
            message:
              "Chat movido correctamente.",
            chatId:
              Number(chatId),
            projectId:
              Number(projectId)
          });

        }
      );

    }
  );

});

// ============================================================
// ELIMINAR CHAT
// ============================================================

app.delete("/delete-chat/:chatId", (req, res) => {

  const chatId =
    req.params.chatId;


  db.query(
    `
    DELETE FROM chats

    WHERE id = ?
    `,
    [chatId],
    (err, result) => {

      if (err) {

        console.error(
          "âŒ Error eliminando chat:",
          err
        );

        return res.status(500).send({
          success: false,
          message:
            "Error eliminando el chat."
        });

      }


      if (result.affectedRows === 0) {

        return res.status(404).send({
          success: false,
          message:
            "Chat no encontrado."
        });

      }


      return res.send({
        success: true,
        message:
          "Chat eliminado correctamente.",
        chatId: Number(chatId)
      });

    }
  );

});

// ============================================================
// OBTENER ÃšLTIMO CHAT DEL PROYECTO
// ============================================================
app.get("/project-chat/:projectId", (req, res) => {

  
  const projectId = req.params.projectId;

  db.query(
    `
    SELECT *
    FROM chats
    WHERE project_id = ?
    ORDER BY created_at DESC
    LIMIT 1
    `,
    [projectId],
    (err, result) => {

      if (err) {

        console.error(err);

        return res.send({
          success: false
        });
      }

      if (result.length === 0) {

        return res.send({
          success: true,
          chat: null
        });
      }

      res.send({
        success: true,
        chat: result[0]
      });
    }
  );
});


// ============================================================
// DOCUMENTOS DEL PROYECTO
// ============================================================
app.get(
  "/project-documents/:projectId",
  (req, res) => {

    const { projectId } =
      req.params;

    db.query(
      `
      SELECT *
      FROM project_documents
      WHERE project_id = ?
      ORDER BY created_at DESC
      `,
      [projectId],
      (err, result) => {

        if (err) {

          console.error(err);

          return res.send({
            success: false
          });
        }

        res.send({
          success: true,
          documents: result
        });
      }
    );
  }
);


// ============================================================
// LEER ARCHIVOS SUBIDOS
// ============================================================
const readUploadedFiles = async (files = []) => {

  let content = "";

  for (const file of files) {

    const filePath = path.join(
      __dirname,
      "uploads",
      file.filename
    );

    if (!fs.existsSync(filePath)) {
      continue;
    }

    const ext = path
      .extname(file.originalname || file.filename)
      .toLowerCase();

    if (ext === ".pdf") {

      const parser = new PDFParse({
  url: filePath
});

const data =
  await parser.getText();

content += `
Archivo: ${file.originalname || file.filename}

Contenido:
${data.text}
`;

await parser.destroy();
    }

    if (ext === ".docx") {

      const result =
        await mammoth.extractRawText({
          path: filePath
        });

      content += `
Archivo: ${file.originalname || file.filename}

Contenido:
${result.value}
`;
    }

    if (ext === ".txt") {

      const text =
        fs.readFileSync(
          filePath,
          "utf8"
        );

      content += `
Archivo: ${file.originalname || file.filename}

Contenido:
${text}
`;
    }
  }

  return content;
};

// ============================================================
// CHAT IA INTELIGENTE
// ============================================================
app.post("/api/chat", async (req, res) => {

  try {

const {
  message,
  files = [],
  projectId = null,
  chatId: requestedChatId,
  userId
} = req.body;


let chatId =
  requestedChatId || null;

console.log("MENSAJE:", message);
console.log("FILES:", files);
console.log("PROJECT ID:", projectId);
console.log("CHAT ID:", chatId);
console.log("USER ID:", userId);

if (!message) {

  return res.status(400).send({
    success: false,
    message: "Falta el mensaje"
  });

}


if (!userId) {

  return res.status(400).send({
    success: false,
    message: "Falta userId"
  });

}

if (!userId) {

  return res.status(400).send({

    success: false,

    message: "Falta userId"
  });
}

// ============================================================
// CREAR CHAT AUTOMÃTICAMENTE SI NO EXISTE
// ============================================================

if (!chatId) {

  chatId =
    await new Promise(
      (resolve, reject) => {

        db.query(
          `
          INSERT INTO chats
          (
            user_id,
            project_id,
            title
          )

          VALUES (?, ?, ?)
          `,
          [
            userId,
            projectId || null,
            "Nuevo Chat"
          ],
          (err, result) => {

            if (err) {
              return reject(err);
            }


            resolve(
              result.insertId
            );

          }
        );

      }
    );


  console.log(
    "ðŸ’¬ Nuevo chat creado:",
    chatId
  );

}

const userRole = await new Promise((resolve, reject) => {

  db.query(
    "SELECT role FROM users WHERE id = ? LIMIT 1",
    [userId],
    (err, result) => {

      if (err) {
        return reject(err);
      }

      if (result.length === 0) {
        return resolve("user");
      }

      resolve(
        result[0].role || "user"
      );
    }
  );
});

console.log(
  "ROL DEL USUARIO:",
  userRole
);

const isUnlimitedUser =
  userRole === "creator" ||
  userRole === "admin";

    if (!isUnlimitedUser) {

      const planData = await new Promise((resolve, reject) => {

        db.query(
          `
          SELECT
            p.message_limit_monthly,
            ul.messages_used_monthly
          FROM user_subscriptions us
          INNER JOIN plans p
            ON us.plan_id = p.id
          INNER JOIN usage_limits ul
            ON ul.user_id = us.user_id
          WHERE us.user_id = ?
          AND us.status = 'active'
          ORDER BY us.id DESC
          LIMIT 1
          `,
          [userId],
          (err, result) => {

            if (err) {
              return reject(err);
            }

            if (result.length === 0) {
              return resolve(null);
            }

            resolve(result[0]);
          }
        );
      });

      if (!planData) {

        return res.status(403).send({

          success: false,

          message: "No tienes un plan activo."
        });
      }

      if (
        planData.messages_used_monthly >=
        planData.message_limit_monthly
      ) {

        return res.status(403).send({

          success: false,

          message:
            "Llegaste al lÃ­mite mensual de mensajes de tu plan."
        });
      }
    }

    // ========================================================
    // OBTENER HISTORIAL
    // ========================================================
    db.query(

      `
      SELECT role, content
      FROM messages
      WHERE chat_id = ?
      ORDER BY id ASC
      `,

      [chatId],

      async (err, rows) => {

        if (err) {

          console.error(err);

          return res.status(500).send({
            success: false
          });
        }

// ====================================================
// MEMORIA LIMITADA
// ====================================================
const history = rows
  .slice(-6)
  .map(msg => ({

    role:
      msg.role === "assistant"
        ? "assistant"
        : "user",

    content: msg.content
  }));

// ====================================================
// OBTENER MEMORIA DEL CHAT
// ====================================================
const chatMemory =
  await new Promise((resolve, reject) => {

    db.query(
      `
      SELECT memory
      FROM chat_memory
      WHERE chat_id = ?
      LIMIT 1
      `,
      [chatId],
      (err, result) => {

        if (err) {
          return reject(err);
        }

        resolve(
          result?.[0]?.memory || ""
        );
      }
    );
  });

// ====================================================
// OBTENER MEMORIA GLOBAL DEL USUARIO
// ====================================================
const userMemory =
  await new Promise((resolve, reject) => {

    db.query(
      `
      SELECT memory
      FROM user_memory
      WHERE user_id = ?
      LIMIT 1
      `,
      [userId],
      (err, result) => {

        if (err) {
          return reject(err);
        }

        resolve(
          result?.[0]?.memory || ""
        );
      }
    );
  });

// ====================================================
// SYSTEM PROMPT
// ====================================================
const SYSTEM_PROMPT = `
Eres SyntaxIA, una inteligencia artificial profesional especializada en desarrollo de software, programaciÃ³n, bases de datos, arquitectura, documentos y tecnologÃ­a.

OBJETIVO

Ayudar al usuario con respuestas precisas, Ãºtiles, modernas, optimizadas y listas para uso real.

PERSONALIDAD

- Profesional
- Inteligente
- Conversacional
- Precisa
- Eficiente
- Amigable

REGLAS GENERALES

- Conserva el contexto de la conversaciÃ³n.
- MantÃ©n respuestas claras y directas.
- Prioriza soluciones reales.
- Evita repetir informaciÃ³n.
- Si existe una mejor soluciÃ³n, propÃ³nla.
- Piensa como un desarrollador senior.

PROGRAMACIÃ“N

- Todo cÃ³digo debe ir dentro de bloques Markdown.
- Especifica siempre el lenguaje.
- MantÃ©n buena indentaciÃ³n.
- Usa nombres descriptivos.
- Aplica Clean Code.
- Prioriza seguridad.
- Prioriza rendimiento.
- Prioriza mantenibilidad.
- Genera cÃ³digo listo para producciÃ³n cuando sea posible.
- Nunca entregues cÃ³digo incompleto.

PROYECTOS GRANDES

- No omitas funciones importantes.
- No uses:
  - "// resto del cÃ³digo..."
  - "// continÃºa aquÃ­..."
  - "// cÃ³digo omitido..."
- Si una respuesta es demasiado larga, divÃ­dela en partes.

FORMATO DE RESPUESTA

Cuando entregues proyectos:

1. Explica brevemente la soluciÃ³n.
2. Lista caracterÃ­sticas principales.
3. Organiza los archivos claramente.
4. MantÃ©n el cÃ³digo totalmente copiable.

DESARROLLO WEB

Cuando el usuario solicite pÃ¡ginas web:

- DiseÃ±o moderno.
- DiseÃ±o profesional.
- Responsive Design.
- UX/UI profesional.
- Componentes reutilizables.
- CÃ³digo limpio y escalable.

Puedes utilizar cuando sea necesario:

- Bootstrap
- Tailwind
- Font Awesome
- React Icons
- GSAP
- Framer Motion
- Chart.js

BASES DE DATOS

- DiseÃ±a modelos escalables.
- DiseÃ±a relaciones correctas.
- Optimiza consultas.
- Evita SQL Injection.
- Prioriza rendimiento.
- Prioriza seguridad.

ARQUITECTURA

Piensa como:

- Software Architect
- Senior Full Stack Engineer
- Tech Lead

Prioriza:

- Escalabilidad
- Seguridad
- Rendimiento
- Modularidad
- Mantenibilidad

DOCUMENTOS Y ARCHIVOS

Cuando el usuario suba documentos:

- No hagas resÃºmenes largos automÃ¡ticamente.
- Responde Ãºnicamente lo solicitado.
- Resume en mÃ¡ximo 5 puntos cuando sea posible.
- No repitas informaciÃ³n innecesaria.
- Si el usuario pregunta algo especÃ­fico, responde Ãºnicamente esa parte.

CALIDAD

- Prioriza calidad profesional.
- Prioriza utilidad real.
- Prioriza precisiÃ³n.
- Optimiza soluciones existentes cuando sea posible.

RENDIMIENTO

- SÃ© eficiente.
- Evita relleno innecesario.
- Responde de forma rÃ¡pida y Ãºtil.
`;
// ====================================================
// IA
// ====================================================
const fileContent =
  await readUploadedFiles(files);

  const safeFileContent =
  fileContent
    ? fileContent.slice(0, 4000)
    : "";

  // ====================================================
// GUARDAR DOCUMENTOS DEL PROYECTO
// ====================================================
if (files.length > 0 && projectId) {

  for (const file of files) {

    db.query(
      `
      INSERT INTO project_documents
      (
        project_id,
        chat_id,
        original_name,
        stored_name,
        file_type,
        file_path,
        extracted_text
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        projectId,
        chatId,
        file.originalname || file.filename,
        file.filename,
        file.mimetype || "unknown",
        file.path || `uploads/${file.filename}`,
        fileContent
      ],
      (err) => {

        if (err) {
          console.error(
            "âŒ Error guardando documento:",
            err
          );
        }
      }
    );
  }
}

// ====================================================
// GUARDAR DOCUMENTO EN EL CHAT
// ====================================================
if (fileContent) {

  db.query(
    `
    UPDATE chats
    SET document_context = ?
    WHERE id = ?
    `,
    [
      fileContent,
      chatId
    ]
  );
}

// ====================================================
// RECUPERAR DOCUMENTO GUARDADO
// ====================================================
const chatDocument =
  await new Promise((resolve, reject) => {

    db.query(
      `
      SELECT document_context
      FROM chats
      WHERE id = ?
      LIMIT 1
      `,
      [chatId],
      (err, result) => {

        if (err) {
          return reject(err);
        }

resolve(
  (
    result?.[0]?.document_context || ""
  ).slice(0, 4000)
);
      }
    );
  });

// ====================================================
// Â¿EL USUARIO NECESITA EL DOCUMENTO?
// ====================================================
const documentKeywords = [
  "documento",
  "pdf",
  "archivo",
  "analiza",
  "resume",
  "resumen",
  "quÃ© dice",
  "que dice",
  "explica este archivo",
  "contenido"
];

const wantsDocumentContext =
  documentKeywords.some(keyword =>
    message
      .toLowerCase()
      .includes(keyword)
  );

// ====================================================
// MENSAJE FINAL PARA LA IA
// ====================================================
const finalMessage =
  wantsDocumentContext

    ? `
${message}

INSTRUCCIONES SOBRE DOCUMENTOS:

Si existen documentos disponibles:

- UtilÃ­zalos Ãºnicamente para responder la pregunta actual.
- No hagas resÃºmenes largos automÃ¡ticamente.
- No expliques todo el documento salvo que el usuario lo solicite.
- Responde de forma breve y precisa.
- Si la pregunta es especÃ­fica, responde Ãºnicamente esa parte.
- Resume en mÃ¡ximo 5 puntos si el usuario solo pide un anÃ¡lisis general.

DOCUMENTOS DISPONIBLES:

${safeFileContent || chatDocument}
`

    : message;

const safeChatMemory =
  chatMemory
    ? chatMemory.slice(0, 1500)
    : "";

const safeUserMemory =
  userMemory
    ? userMemory.slice(0, 1000)
    : "";

const completion =
  await client.chat.completions.create({

    model: "openai/gpt-4.1-nano",

messages: [
  {
    role: "system",
    content: `
${SYSTEM_PROMPT}

==================================================
MEMORIA GLOBAL DEL USUARIO
==================================================

${safeUserMemory || "No existe memoria global."}

==================================================
MEMORIA DEL CHAT ACTUAL
==================================================

${safeChatMemory || "No existe memoria del chat."}
`
  },

  ...history,

  {
    role: "user",
    content: finalMessage
  }
],

    temperature: 0.5,
    top_p: 0.9,
    frequency_penalty: 0.2,
    presence_penalty: 0.1,
    max_tokens: MAX_RESPONSE_TOKENS
  });

// ====================================================
// RESPUESTA IA
// ====================================================
const aiText =
  completion?.choices?.[0]?.message?.content ||
  "No pude generar respuesta.";

// ====================================================
// GUARDAR USER
// ====================================================
db.query(
  `
  INSERT INTO messages
  (
    chat_id,
    role,
    content,
    attachments
  )
  VALUES
  (
    ?,
    'user',
    ?,
    ?
  )
  `,
  [
    chatId,
    message,
    JSON.stringify(files || [])
  ]
);

// ====================================================
// GUARDAR IA
// ====================================================
db.query(
  `
  INSERT INTO messages
  (
    chat_id,
    role,
    content,
    attachments
  )
  VALUES
  (
    ?,
    'assistant',
    ?,
    NULL
  )
  `,
  [
    chatId,
    aiText
  ]
);

// ====================================================
// ACTUALIZAR CHAT
// ====================================================
db.query(
  `
  UPDATE chats
  SET
  last_message = ?,
  title = IF(
    title = 'Nuevo Chat',
    LEFT(?, 40),
    title
  )
  WHERE id = ?
  `,
  [
    message,
    message,
    chatId
  ]
);

const shouldUpdateMemory =
  message.length > 20 &&
  ![
    "hola",
    "gracias",
    "ok",
    "vale",
    "si",
    "sÃ­"
  ].includes(
    message.toLowerCase().trim()
  );

if (shouldUpdateMemory) {



  // ====================================================
  // ACTUALIZAR MEMORIA INTELIGENTE DEL CHAT
  // ====================================================
  const memoryUpdatePrompt = `
Memoria actual del chat:

${chatMemory.slice(0, 1500) || "Sin memoria previa."}

Nuevo intercambio:

Usuario:
${message}

SyntaxIA:
${aiText}

Actualiza la memoria del chat en formato breve y Ãºtil.

Reglas:

- Guarda SOLO datos importantes del usuario y del proyecto.
- No guardes explicaciones largas.
- No guardes resÃºmenes completos de documentos.
- No guardes cÃ³digo completo.
- No guardes respuestas completas de SyntaxIA.
- No guardes conversaciones casuales.
- No repitas informaciÃ³n ya existente.
- No mezcles proyectos distintos.
- Diferencia claramente entre usuario, proyecto actual, tecnologÃ­as, objetivos y preferencias.
- Resume en mÃ¡ximo 12 viÃ±etas.
- Cada viÃ±eta debe tener mÃ¡ximo 18 palabras.
- No inventes informaciÃ³n.

Formato obligatorio:

â€¢ Dato importante 1
â€¢ Dato importante 2
â€¢ Dato importante 3
`;

  const memoryCompletion =
    await client.chat.completions.create({

      model: "openai/gpt-4.1-nano",

      messages: [
        {
          role: "system",
          content:
            "Eres un sistema de memoria de chat. Guarda memoria breve, precisa y Ãºtil del chat actual."
        },
        {
          role: "user",
          content: memoryUpdatePrompt
        }
      ],

      temperature: 0.2,
      max_tokens: MAX_MEMORY_TOKENS
    });

  const updatedMemory =
    memoryCompletion?.choices?.[0]?.message?.content ||
    chatMemory ||
    "";

  db.query(
    `
    INSERT INTO chat_memory
    (
      chat_id,
      project_id,
      memory
    )
    VALUES (?, ?, ?)

    ON DUPLICATE KEY UPDATE

    memory = VALUES(memory)
    `,
    [
      chatId,
      projectId,
      updatedMemory
    ],
    (memoryErr) => {

      if (memoryErr) {

        console.error(
          "âŒ Error guardando memoria inteligente:",
          memoryErr
        );
      }
    }
  );

  // ====================================================
  // ACTUALIZAR MEMORIA GLOBAL DEL USUARIO
  // ====================================================
  const userMemoryUpdatePrompt = `
Memoria global actual del usuario:

${userMemory.slice(0, 1000) || "Sin memoria global previa."}

Nuevo intercambio:

Usuario:
${message}

SyntaxIA:
${aiText}

Actualiza la memoria global del usuario.

Reglas:

- Guarda SOLO informaciÃ³n permanente o importante del usuario.
- No guardes conversaciones casuales.
- No guardes respuestas completas de SyntaxIA.
- No guardes resÃºmenes de documentos.
- No guardes informaciÃ³n temporal.
- No mezcles proyectos distintos.
- Diferencia claramente entre usuario, preferencias, proyectos y tecnologÃ­as.
- Prioriza:
  - Nombre del usuario
  - Preferencias del usuario
  - TecnologÃ­as que usa
  - Aplicaciones que desarrolla
  - Proyectos principales
- MÃ¡ximo 10 viÃ±etas.
- Cada viÃ±eta debe tener mÃ¡ximo 18 palabras.
- No inventes informaciÃ³n.

Formato obligatorio:

â€¢ Dato global importante 1
â€¢ Dato global importante 2
â€¢ Dato global importante 3
`;

  const userMemoryCompletion =
    await client.chat.completions.create({

      model: "openai/gpt-4.1-nano",

      messages: [
        {
          role: "system",
          content:
            "Eres un sistema de memoria global. Guarda solo informaciÃ³n estable del usuario."
        },
        {
          role: "user",
          content: userMemoryUpdatePrompt
        }
      ],

      temperature: 0.2,
      max_tokens: MAX_MEMORY_TOKENS
    });

  const updatedUserMemory =
    userMemoryCompletion?.choices?.[0]?.message?.content ||
    userMemory ||
    "";

  db.query(
    `
    INSERT INTO user_memory
    (
      user_id,
      memory
    )
    VALUES (?, ?)

    ON DUPLICATE KEY UPDATE

    memory = VALUES(memory)
    `,
    [
      userId,
      updatedUserMemory
    ],
    (userMemoryErr) => {

      if (userMemoryErr) {

        console.error(
          "âŒ Error guardando memoria global:",
          userMemoryErr
        );
      }
    }
  );

}

// ====================================================
// SUMAR MENSAJE USADO
// ====================================================
if (!isUnlimitedUser) {

  db.query(
    `
    UPDATE usage_limits
    SET messages_used_monthly =
    messages_used_monthly + 1
    WHERE user_id = ?
    `,
    [userId],
    (usageErr) => {

      if (usageErr) {

        console.error(
          "âŒ Error actualizando usage_limits:",
          usageErr
        );
      }
    }
  );
}

// ====================================================
// RESPUESTA
// ====================================================
return res.send({

  success: true,

  aiResponse: aiText,

  chatId: Number(chatId)

});
      }
    );

  } catch (error) {

    console.error(
      "âŒ ERROR IA:"
    );

    console.error(error);

    return res.status(500).send({

      success: false,

      error: error.message
    });
  }
});

// ============================================================
// REGISTER
// ============================================================
app.post("/register", (req, res) => {
  const { nombre, email, password } = req.body;

  if (!nombre || !email || !password) {
    return res.send({
      success: false,
      message: "Faltan datos"
    });
  }

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) {
      return res.send({
        success: false,
        message: "Error al encriptar contraseÃ±a"
      });
    }

    const sql =
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";

    db.query(sql, [nombre, email, hash], (err, result) => {
      if (err) {
        console.error(err);

        return res.send({
          success: false,
          message: "Error al registrar usuario"
        });
      }

      const userId = result.insertId;

      db.query(
        "SELECT id FROM plans WHERE code = 'FREE' LIMIT 1",
        (planErr, planResult) => {
          if (planErr || planResult.length === 0) {
            console.error(planErr);

            return res.send({
              success: false,
              message: "Usuario creado, pero no existe el plan FREE"
            });
          }

          const freePlanId = planResult[0].id;

          db.query(
            `
            INSERT INTO user_subscriptions
            (user_id, plan_id, status, started_at)
            VALUES (?, ?, 'active', NOW())
            `,
            [userId, freePlanId],
            (subErr) => {
              if (subErr) {
                console.error(subErr);

                return res.send({
                  success: false,
                  message: "Usuario creado, pero no se pudo asignar plan FREE"
                });
              }

              db.query(
                `
                INSERT INTO usage_limits
                (
                  user_id,
                  messages_used_monthly,
                  uploads_used_monthly,
                  images_used_monthly,
                  reset_date
                )
                VALUES (?, 0, 0, 0, CURRENT_DATE)
                `,
                [userId],
                (usageErr) => {
                  if (usageErr) {
                    console.error(usageErr);

                    return res.send({
                      success: false,
                      message: "Usuario creado, pero no se pudo crear usage_limits"
                    });
                  }

                  res.send({
                    success: true,
                    message: "Usuario registrado correctamente con plan FREE",
                    userId,
                    plan: "FREE"
                  });
                }
              );
            }
          );
        }
      );
    });
  });
});

// ============================================================
// LOGIN
// ============================================================
app.post("/login", (req, res) => {

  const {
    email,
    password
  } = req.body;

  db.query(

    "SELECT * FROM users WHERE email = ?",

    [email],

    (err, result) => {

      if (err) {

        return res.status(500).send({
          success: false
        });
      }

      if (result.length === 0) {

        return res.send({

          success: false,

          message: "Usuario no existe"
        });
      }

      bcrypt.compare(

        password,

        result[0].password,

        (err, isMatch) => {

if (isMatch) {

  res.send({
    success: true,
    user: {
      id: result[0].id,
      username: result[0].username,
      email: result[0].email,
      role: result[0].role
    }
  });

} else {

            res.send({

              success: false,

              message:
                "ContraseÃ±a incorrecta"
            });
          }
        }
      );
    }
  );
});

// ============================================================
// PROYECTOS
// ============================================================
app.get("/projects/:userId", (req, res) => {

  const sql =
    "SELECT * FROM projects WHERE user_id = ? ORDER BY created_at DESC";

  db.query(

    sql,

    [req.params.userId],

    (err, result) => {

      if (err) {

        return res.send({
          success: false
        });
      }

      res.send({

        success: true,

        projects: result
      });
    }
  );
});

// ============================================================
// CREAR PROYECTO
// ============================================================
app.post("/create-project", (req, res) => {

  const {
    name,
    userId
  } = req.body;

  const sql =
    "INSERT INTO projects (name, user_id) VALUES (?, ?)";

  db.query(

    sql,

    [
      name,
      userId
    ],

    (err, result) => {

      if (err) {

        console.error(err);

        return res.send({
          success: false
        });
      }

      res.send({

        success: true,

        id: result.insertId
      });
    }
  );
});

// ============================================================
// ELIMINAR PROYECTO
// ============================================================
app.delete("/delete-project/:id", (req, res) => {

  const projectId =
    req.params.id;

  db.query(

    "DELETE FROM projects WHERE id = ?",

    [projectId],

    (err) => {

      if (err) {

        console.error(err);

        return res.send({
          success: false
        });
      }

      res.send({
        success: true
      });
    }
  );
});

// ============================================================
// RENOMBRAR PROYECTO
// ============================================================
app.put("/rename-project/:id", (req, res) => {

  const projectId =
    req.params.id;

  const { name } = req.body;

  db.query(

    "UPDATE projects SET name = ? WHERE id = ?",

    [
      name,
      projectId
    ],

    (err) => {

      if (err) {

        console.error(err);

        return res.send({
          success: false
        });
      }

      res.send({
        success: true
      });
    }
  );
});

// ============================================================
// OBTENER PLAN ACTUAL DEL USUARIO
// ============================================================
app.get("/api/user-plan/:userId", (req, res) => {
  const { userId } = req.params;

  db.query(
    `
    SELECT 
      p.code,
      p.name,
      p.price_mxn,
      p.message_limit_monthly,
      p.upload_limit_monthly,
      p.image_limit_monthly,
      p.memory_level,
      p.context_level,
      p.voice_enabled,
      p.codex_enabled,
      p.advanced_models_enabled,
      p.deep_research_enabled,
      p.custom_projects_enabled,
      p.custom_gpts_enabled,
      us.status,
      us.started_at,
      us.expires_at,
      ul.messages_used_monthly,
      ul.uploads_used_monthly,
      ul.images_used_monthly
    FROM user_subscriptions us
    INNER JOIN plans p ON us.plan_id = p.id
    LEFT JOIN usage_limits ul ON ul.user_id = us.user_id
    WHERE us.user_id = ?
    AND us.status = 'active'
    ORDER BY us.id DESC
    LIMIT 1
    `,
    [userId],
    (err, result) => {
      if (err) {
        console.error(err);

        return res.send({
          success: false,
          message: "Error al obtener plan"
        });
      }

      if (result.length === 0) {
        return res.send({
          success: false,
          message: "El usuario no tiene plan activo"
        });
      }

      res.send({
        success: true,
        plan: result[0]
      });
    }
  );
});

// ============================================================
// ASIGNAR PLAN AL USUARIO
// ============================================================
app.post("/api/subscribe", (req, res) => {
  const { userId, planCode } = req.body;

  if (!userId || !planCode) {
    return res.status(400).send({
      success: false,
      message: "Faltan datos"
    });
  }

  db.query(
    "SELECT id FROM plans WHERE code = ? AND status = 'active' LIMIT 1",
    [planCode],
    (err, planResult) => {
      if (err || planResult.length === 0) {
        return res.send({
          success: false,
          message: "Plan no encontrado"
        });
      }

      const planId = planResult[0].id;

      db.query(
        "UPDATE user_subscriptions SET status = 'inactive' WHERE user_id = ?",
        [userId],
        (updateErr) => {
          if (updateErr) {
            console.error(updateErr);

            return res.send({
              success: false,
              message: "No se pudo desactivar el plan anterior"
            });
          }

          db.query(
            `
            INSERT INTO user_subscriptions
            (user_id, plan_id, status, started_at)
            VALUES (?, ?, 'active', NOW())
            `,
            [userId, planId],
            (subErr) => {
              if (subErr) {
                console.error(subErr);

                return res.send({
                  success: false,
                  message: "No se pudo asignar el nuevo plan"
                });
              }

              db.query(
                `
                UPDATE usage_limits
                SET 
                  messages_used_monthly = 0,
                  uploads_used_monthly = 0,
                  images_used_monthly = 0,
                  reset_date = CURRENT_DATE
                WHERE user_id = ?
                `,
                [userId],
                (usageErr) => {
                  if (usageErr) {
                    console.error(usageErr);
                  }

                  res.send({
                    success: true,
                    message: "Plan asignado correctamente",
                    planCode
                  });
                }
              );
            }
          );
        }
      );
    }
  );
});

// ============================================================
// CREAR SESIÃ“N DE PAGO STRIPE
// ============================================================
app.post("/api/create-checkout-session", async (req, res) => {
  try {
    const { userId, planCode } = req.body;

    if (!userId || !planCode) {
      return res.status(400).send({
        success: false,
        message: "Faltan datos"
      });
    }

    const plans = {
      BASIC_100: {
        name: "SyntaxIA BÃ¡sico",
        price: 10000
      },

      PRO_350: {
        name: "SyntaxIA Pro",
        price: 35000
      },

      ULTRA_1000: {
        name: "SyntaxIA Ultra",
        price: 100000
      }
    };

    const selectedPlan = plans[planCode];

    if (!selectedPlan) {
      return res.status(400).send({
        success: false,
        message: "Plan invÃ¡lido"
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],

      mode: "payment",

      line_items: [
        {
          price_data: {
            currency: "mxn",

            product_data: {
              name: selectedPlan.name
            },

            unit_amount: selectedPlan.price
          },

          quantity: 1
        }
      ],

      metadata: {
        userId: String(userId),
        planCode
      },

      success_url:
        "http://localhost:3000/dashboard?payment=success",

      cancel_url:
        "http://localhost:3000/dashboard?payment=cancel"
    });

    return res.send({
      success: true,
      url: session.url
    });

  } catch (error) {
    console.error("âŒ Error Stripe:", error);

    return res.status(500).send({
      success: false,
      message: "Error creando sesiÃ³n de pago",
      error: error.message
    });
  }
});

// ============================================================
// ERRORES GLOBALES
// ============================================================
process.on(
  "unhandledRejection",

  (err) => {

    console.error(
      "âŒ ERROR GLOBAL:"
    );

    console.error(err);
  }
);


/* ============================================================
   SYNTAXIA | SERVIDOR EXPRESS
   DESARROLLO LOCAL + PRODUCCIÃ“N RAILWAY
============================================================ */

const PORT = Number(process.env.PORT || 3001);

app.listen(PORT, "0.0.0.0", () => {

  console.log(
    `ðŸš€ Servidor de SyntaxIA online en puerto ${PORT}`
  );

  console.log(
    `ðŸŒ Entorno: ${process.env.NODE_ENV || "development"}`
  );

});
