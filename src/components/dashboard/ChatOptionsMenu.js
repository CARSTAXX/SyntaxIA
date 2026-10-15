import React, {
  useState
} from "react";

import {
  FolderInput,
  FolderPlus,
  PenLine,
  Trash,
  ChevronRight
} from "lucide-react";

import {
  AnimatePresence,
  motion
} from "motion/react";


const ChatOptionsMenu = ({
  chat,
  projects,
  onRename,
  onMove,
  onCreateProject,
  onDelete
}) => {

  const [showProjects, setShowProjects] =
    useState(false);


  return (

    <motion.div
      className="chat-options-menu"

      initial={{
        opacity: 0,
        y: -5,
        scale: 0.96
      }}

      animate={{
        opacity: 1,
        y: 0,
        scale: 1
      }}

      exit={{
        opacity: 0,
        y: -4,
        scale: 0.97
      }}

      transition={{
        duration: 0.15,
        ease: "easeOut"
      }}

      onClick={(event) =>
        event.stopPropagation()
      }
    >

      {/* =====================================================
          RENOMBRAR
      ===================================================== */}

      <button
        type="button"
        className="chat-option-btn"

        onClick={() =>
          onRename(chat)
        }
      >

        <PenLine
          size={16}
          strokeWidth={1.8}
        />

        <span>
          Renombrar
        </span>

      </button>


      {/* =====================================================
          MOVER A PROYECTO
      ===================================================== */}

      <div
        className="chat-move-wrapper"

        onMouseEnter={() =>
          setShowProjects(true)
        }

        onMouseLeave={() =>
          setShowProjects(false)
        }
      >

        <button
          type="button"
          className="chat-option-btn"

          onClick={() =>
            setShowProjects(
              (previous) => !previous
            )
          }
        >

          <FolderInput
            size={16}
            strokeWidth={1.8}
          />

          <span>
            Mover a un proyecto
          </span>

          <ChevronRight
            className="chat-option-chevron"
            size={15}
            strokeWidth={1.8}
          />

        </button>


        <AnimatePresence>

          {showProjects && (

            <motion.div
              className="chat-project-submenu"

              initial={{
                opacity: 0,
                x: -5,
                scale: 0.97
              }}

              animate={{
                opacity: 1,
                x: 0,
                scale: 1
              }}

              exit={{
                opacity: 0,
                x: -4,
                scale: 0.97
              }}

              transition={{
                duration: 0.14
              }}
            >

              {/* NUEVO PROYECTO */}

              <button
                type="button"

                onClick={() =>
                  onCreateProject(chat)
                }
              >

                <FolderPlus
                  size={16}
                  strokeWidth={1.8}
                />

                <span>
                  Nuevo proyecto
                </span>

              </button>


              {projects.length > 0 && (

                <div className="chat-project-divider" />

              )}


              {/* PROYECTOS EXISTENTES */}

              {projects.map((project) => (

                <button
                  type="button"
                  key={project.id}

                  disabled={
                    Number(project.id) ===
                    Number(chat.project_id)
                  }

                  onClick={() =>
                    onMove(
                      chat,
                      project
                    )
                  }
                >

                  <span className="chat-project-dot" />

                  <span>
                    {project.name}
                  </span>

                </button>

              ))}

            </motion.div>

          )}

        </AnimatePresence>

      </div>


      <div className="chat-options-divider" />


      {/* =====================================================
          ELIMINAR
      ===================================================== */}

      <button
        type="button"
        className="chat-option-btn chat-delete-option"

        onClick={() =>
          onDelete(chat)
        }
      >

        <Trash
          size={16}
          strokeWidth={1.8}
        />

        <span>
          Eliminar
        </span>

      </button>

    </motion.div>

  );

};


export default ChatOptionsMenu;