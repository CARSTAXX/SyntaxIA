import React from "react";

import {
  Ellipsis,
  MessageSquare
} from "lucide-react";

import {
  AnimatePresence,
  motion
} from "motion/react";

import ChatOptionsMenu from "./ChatOptionsMenu";


const ChatHistory = ({
  chats,
  projects,
  currentChatId,
  openChatMenuId,
  setOpenChatMenuId,
  onOpenChat,
  onRenameChat,
  onMoveChat,
  onCreateProjectForChat,
  onDeleteChat,
  isLoadingHistory
}) => {

  return (

    <div className="chat-history">

      {/* =====================================================
          TÍTULO
      ===================================================== */}

      <p className="chat-history-title">
        Chats
      </p>


      {/* =====================================================
          CARGANDO
      ===================================================== */}

      {isLoadingHistory && (

        <div className="chat-history-status">
          Cargando chats...
        </div>

      )}


      {/* =====================================================
          SIN CHATS
      ===================================================== */}

      {!isLoadingHistory &&
        chats.length === 0 && (

          <div className="chat-history-empty">
            Aún no hay chats
          </div>

        )}


      {/* =====================================================
          LISTA DE CHATS
      ===================================================== */}

      {!isLoadingHistory && (

        <ul className="chat-history-list">

          {chats.map((chat) => {

            const isActive =
              Number(currentChatId) ===
              Number(chat.id);


            return (

              <li
                key={chat.id}

                className={
                  `chat-history-item ${
                    isActive
                      ? "active"
                      : ""
                  }`
                }
              >

                {/* ===========================================
                    ABRIR CHAT
                =========================================== */}

                <button
                  type="button"
                  className="chat-history-main"

                  onClick={() =>
                    onOpenChat(chat)
                  }

                  title={
                    chat.title ||
                    "Nuevo Chat"
                  }
                >

                  <MessageSquare
                    className="chat-history-icon"
                    size={16}
                    strokeWidth={1.7}
                  />


                  <span className="chat-history-name">

                    {chat.title ||
                      "Nuevo Chat"}

                  </span>

                </button>


                {/* ===========================================
                    MENÚ DE TRES PUNTOS
                =========================================== */}

                <div className="chat-history-menu-anchor">

                  <motion.button
                    type="button"
                    className="chat-history-dots"

                    aria-label={
                      `Opciones de ${
                        chat.title ||
                        "Nuevo Chat"
                      }`
                    }

                    aria-expanded={
                      openChatMenuId ===
                      chat.id
                    }

                    title="Opciones"

                    onClick={(event) => {

                      event.stopPropagation();


                      setOpenChatMenuId(

                        openChatMenuId ===
                          chat.id

                          ? null

                          : chat.id

                      );

                    }}

                    whileHover={{
                      scale: 1.08
                    }}

                    whileTap={{
                      scale: 0.92
                    }}
                  >

                    <Ellipsis
                      size={18}
                      strokeWidth={1.9}
                    />

                  </motion.button>


                  {/* =========================================
                      OPCIONES DEL CHAT
                  ========================================= */}

                  <AnimatePresence>

                    {openChatMenuId ===
                      chat.id && (

                      <ChatOptionsMenu
                        chat={chat}

                        projects={
                          projects
                        }

                        onRename={
                          onRenameChat
                        }

                        onMove={
                          onMoveChat
                        }

                        onCreateProject={
                          onCreateProjectForChat
                        }

                        onDelete={
                          onDeleteChat
                        }
                      />

                    )}

                  </AnimatePresence>

                </div>

              </li>

            );

          })}

        </ul>

      )}

    </div>

  );

};


export default ChatHistory;