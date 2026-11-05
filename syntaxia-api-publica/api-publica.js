
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "OPTIONS"],
  allowedHeaders: ["Content-Type", "X-Prueba"]
}));

const recursos = [
  { id: 1, nombre: "Sistema Solar", categoria: "Astronomía" },
  { id: 2, nombre: "La Luna", categoria: "Astronomía" },
  { id: 3, nombre: "Marte", categoria: "Astronomía" },
  { id: 4, nombre: "Estación Espacial Internacional", categoria: "Espacio" },
  { id: 5, nombre: "Telescopio James Webb", categoria: "Espacio" }
];

app.get("/api/recursos", (req, res) => {
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const inicio = (page - 1) * limit;

  res.json({
    total: recursos.length,
    page,
    limit,
    next: inicio + limit < recursos.length
      ? `/api/recursos?limit=${limit}&page=${page + 1}`
      : null,
    results: recursos.slice(inicio, inicio + limit)
  });
});

app.get("/api/recursos/:id", (req, res) => {
  const recurso = recursos.find(r => String(r.id) === req.params.id);

  if (!recurso) {
    return res.status(404).json({
      success: false,
      error: "Recurso no encontrado"
    });
  }

  res.json(recurso);
});


app.get("/api/info", (req, res) => {
  res.json({
    nombre: "SyntaxIA API Pública",
    finalidad: "Demostración educativa",
    usoEducativo: true,
    condiciones: "Se autoriza el uso educativo y las pruebas de integración. No se permite el uso abusivo."
  });
});


app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Ruta no encontrada"
  });
});


const PORT = process.env.PORT || 3002;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SyntaxIA API pública funcionando en puerto ${PORT}`);
});
