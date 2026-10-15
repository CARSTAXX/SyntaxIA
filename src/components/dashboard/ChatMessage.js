import React from "react";

import ReactMarkdown from "react-markdown";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";


const ChatMessage = ({
  message
}) => {
  const isUser =
    message.role === "user";

  const attachments =
    Array.isArray(message.attachments)
      ? message.attachments
      : [];

  return (
    <div
      className={`message-row ${message.role}`}
    >
      {/* ===============================================
          INFORMACIÓN DEL MENSAJE
      =============================================== */}

      <div className="message-meta">
        <strong>
          {isUser
            ? "Tú"
            : "SyntaxIA"}
        </strong>

        <span>
          {new Date().toLocaleTimeString(
            [],
            {
              hour: "2-digit",
              minute: "2-digit"
            }
          )}
        </span>
      </div>


      {/* ===============================================
          BURBUJA
      =============================================== */}

      <div
        className={`chat-bubble ${message.role}`}
      >
        {/* =============================================
            ARCHIVOS ADJUNTOS
        ============================================= */}

        {attachments.length > 0 && (
          <div className="bubble-files-list">
            {attachments.map(
              (file, index) => {

                const fileName =
                  file.name ||
                  file.originalname ||
                  file.filename ||
                  "Archivo adjunto";

                return (
                  <div
                    key={`${fileName}-${index}`}
                    className="bubble-file-card"
                  >
                    <div className="bubble-file-icon">
                      📄
                    </div>

                    <div className="bubble-file-info">
                      <strong>
                        {fileName}
                      </strong>

                      <span>
                        Documento
                      </span>
                    </div>
                  </div>
                );
              }
            )}
          </div>
        )}


        {/* =============================================
            CONTENIDO
        ============================================= */}

        <div className="user-text-bubble">
          <ReactMarkdown
            skipHtml={true}
            components={{
              code({
                inline,
                className,
                children,
                ...props
              }) {
                const match =
                  /language-(\w+)/.exec(
                    className || ""
                  );

                if (
                  !inline &&
                  match
                ) {
                  return (
                    <SyntaxHighlighter
                      style={oneDark}
                      language={match[1]}
                      PreTag="div"
                      wrapLongLines={true}
                      customStyle={{
                        width: "100%",
                        maxWidth: "100%",
                        overflow: "visible",
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                        margin: 0,
                        padding: "20px",
                        borderRadius: "16px",
                        background: "#111827"
                      }}
                      codeTagProps={{
                        style: {
                          whiteSpace: "pre-wrap",
                          wordBreak: "break-word"
                        }
                      }}
                      {...props}
                    >
                      {String(children).replace(
                        /\n$/,
                        ""
                      )}
                    </SyntaxHighlighter>
                  );
                }

                return (
                  <code
                    className={className}
                    {...props}
                  >
                    {children}
                  </code>
                );
              }
            }}
          >
            {message.content || ""}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};


export default ChatMessage;