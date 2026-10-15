import React from "react";

import {
  ArrowUp,
  LoaderCircle,
  Paperclip,
  X
} from "lucide-react";

import {
  AnimatePresence,
  motion
} from "motion/react";


const ChatInput = ({
  inputMessage,
  setInputMessage,
  selectedFiles,
  setSelectedFiles,
  isLoading,
  onSendMessage
}) => {

  // ==========================================================
  // ESTADO DEL INPUT
  // ==========================================================

  const canSend =
    inputMessage.trim().length > 0 ||
    selectedFiles.length > 0;


  // ==========================================================
  // SELECCIONAR ARCHIVOS
  // ==========================================================

  const handleFileChange = (event) => {

    const files = Array.from(
      event.target.files || []
    );

    setSelectedFiles(files);

    event.target.value = "";

  };


  // ==========================================================
  // LIMPIAR ARCHIVOS
  // ==========================================================

  const clearSelectedFiles = () => {

    setSelectedFiles([]);

    const fileInput =
      document.getElementById(
        "fileUpload"
      );

    if (fileInput) {
      fileInput.value = "";
    }

  };


  // ==========================================================
  // ABRIR SELECTOR DE ARCHIVOS
  // ==========================================================

  const openFileSelector = () => {

    const fileInput =
      document.getElementById(
        "fileUpload"
      );

    if (fileInput) {
      fileInput.click();
    }

  };


  // ==========================================================
  // ENTER PARA ENVIAR
  // ==========================================================

  const handleKeyDown = (event) => {

    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {

      event.preventDefault();

      if (
        canSend &&
        !isLoading
      ) {
        onSendMessage();
      }

    }

  };


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <motion.div
      className="input-container-wrapper"
      initial={{
        opacity: 0,
        y: 18
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1]
      }}
    >

      {/* =====================================================
          ARCHIVOS SELECCIONADOS
      ===================================================== */}

      <AnimatePresence>

        {selectedFiles.length > 0 && (

          <motion.div
            className="selected-files-preview"
            initial={{
              opacity: 0,
              y: 10,
              scale: 0.98
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1
            }}
            exit={{
              opacity: 0,
              y: 8,
              scale: 0.98
            }}
            transition={{
              duration: 0.22,
              ease: "easeOut"
            }}
          >

            <AnimatePresence>

              {selectedFiles.map(
                (file, index) => (

                  <motion.div
                    className="selected-file-chip"
                    key={`${file.name}-${index}`}
                    initial={{
                      opacity: 0,
                      x: -12,
                      scale: 0.94
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      scale: 1
                    }}
                    exit={{
                      opacity: 0,
                      x: -8,
                      scale: 0.94
                    }}
                    transition={{
                      duration: 0.2,
                      delay: index * 0.04
                    }}
                  >

                    <span className="file-icon">

                      <Paperclip
                        size={15}
                        strokeWidth={1.9}
                      />

                    </span>


                    <span className="file-name">
                      {file.name}
                    </span>


                    <motion.button
                      type="button"
                      className="remove-file-btn"
                      onClick={clearSelectedFiles}
                      aria-label={`Eliminar ${file.name}`}
                      whileHover={{
                        scale: 1.12
                      }}
                      whileTap={{
                        scale: 0.88
                      }}
                    >

                      <X
                        size={14}
                        strokeWidth={2}
                      />

                    </motion.button>

                  </motion.div>

                )
              )}

            </AnimatePresence>

          </motion.div>

        )}

      </AnimatePresence>


      {/* =====================================================
          CAJA DE MENSAJE
      ===================================================== */}

      <motion.div
        className="input-container"
        transition={{
          duration: 0.2
        }}
      >

        {/* ===================================================
            ADJUNTAR
        =================================================== */}

        <motion.button
          type="button"
          className="attach-btn"
          onClick={openFileSelector}
          aria-label="Adjuntar archivo"
          title="Adjuntar archivo"
          whileHover={{
            scale: 1.08,
            rotate: -5
          }}
          whileTap={{
            scale: 0.9,
            rotate: 0
          }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 20
          }}
        >

          <Paperclip
            size={19}
            strokeWidth={1.9}
          />

        </motion.button>


        {/* ===================================================
            INPUT DE ARCHIVOS
        =================================================== */}

        <input
          id="fileUpload"
          type="file"
          hidden
          multiple
          accept="
            image/*,
            .pdf,
            .doc,
            .docx,
            .txt,
            .csv,
            .xls,
            .xlsx,
            .ppt,
            .pptx
          "
          onChange={handleFileChange}
        />


        {/* ===================================================
            INPUT DE MENSAJE
        =================================================== */}

        <input
          type="text"
          placeholder="Pregunta lo que quieras..."
          value={inputMessage}
          onChange={(event) =>
            setInputMessage(
              event.target.value
            )
          }
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          autoFocus
        />


        {/* ===================================================
            ENVIAR
        =================================================== */}

        <motion.button
          type="button"
          className={`send-arrow-btn ${
            canSend
              ? "send-arrow-active"
              : ""
          }`}
          onClick={onSendMessage}
          disabled={
            isLoading ||
            !canSend
          }
          aria-label={
            isLoading
              ? "Enviando mensaje"
              : "Enviar mensaje"
          }
          title="Enviar"
          whileHover={
            canSend && !isLoading
              ? {
                  scale: 1.08,
                  y: -1
                }
              : {}
          }
          whileTap={
            canSend && !isLoading
              ? {
                  scale: 0.9
                }
              : {}
          }
          transition={{
            type: "spring",
            stiffness: 450,
            damping: 22
          }}
        >

          <AnimatePresence
            mode="wait"
            initial={false}
          >

            {isLoading ? (

              <motion.span
                key="loading"
                className="send-icon-wrapper"
                initial={{
                  opacity: 0,
                  scale: 0.7
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  scale: 0.7
                }}
              >

                <LoaderCircle
                  size={18}
                  strokeWidth={2}
                  className="send-loader-icon"
                />

              </motion.span>

            ) : (

              <motion.span
                key="send"
                className="send-icon-wrapper"
                initial={{
                  opacity: 0,
                  y: 5,
                  scale: 0.8
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  y: -5,
                  scale: 0.8
                }}
                transition={{
                  duration: 0.16
                }}
              >

                <ArrowUp
                  size={19}
                  strokeWidth={2.2}
                />

              </motion.span>

            )}

          </AnimatePresence>

        </motion.button>

      </motion.div>

    </motion.div>

  );

};


export default ChatInput;