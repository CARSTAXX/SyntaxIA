
import React from "react";

import {
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  PanelLeftClose,
  SquarePen,
  FolderPlus,
  FolderClosed,
  Ellipsis,
  PenLine,
  Trash,
  Orbit,
  Telescope,
  HeartPulse
} from "lucide-react";

import {
  AnimatePresence,
  motion
} from "motion/react";

import ChatHistory from "./ChatHistory";

const Sidebar = ({
  isSidebarOpen,
  onToggleSidebar,
  onNewChat,
  onOpenCreateProject,

  projects,
  onOpenProject,

  openMenuId,
  setOpenMenuId,

  onRenameProject,
  onDeleteProject,

  chats,
  currentChatId,
  openChatMenuId,
  setOpenChatMenuId,
  onOpenChat,
  onRenameChat,
  onMoveChat,
  onCreateProjectForChat,
  onDeleteChat,
  isLoadingHistory,

  user
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const nasaExplorerActivo =
    location.pathname === "/nasa";

  const nasaApodActivo =
    location.pathname === "/nasa/apod" ||
    location.pathname.startsWith("/nasa/apod/");

  const atlasActivo =
    location.pathname === "/atlas-humano";

  return (
    <aside className="syntaxia-sidebar">

      {/* =====================================
          HEADER
      ===================================== */}

      <div className="sidebar-header">

        <button
          type="button"
          className="icon-btn-toggle"
          onClick={onToggleSidebar}
          aria-label={
            isSidebarOpen
              ? "Cerrar barra lateral"
              : "Abrir barra lateral"
          }
          title={
            isSidebarOpen
              ? "Cerrar barra lateral"
              : "Abrir barra lateral"
          }
        >
          <PanelLeftClose
            size={20}
            strokeWidth={1.8}
          />
        </button>

        <button
          type="button"
          className="new-chat-btn"
          onClick={onNewChat}
        >
          <SquarePen
            size={18}
            strokeWidth={1.8}
          />

          <span>Nuevo chat</span>
        </button>

      </div>

      {/* =====================================
          CONTENIDO DEL SIDEBAR
      ===================================== */}

      <nav className="sidebar-nav">

        {/* =====================================
            EXPLORACIÓN ESPACIAL
        ===================================== */}

        <div className="nav-section">

          <p className="section-title">
            Exploración espacial
          </p>

          {/* NASA EXPLORER ORIGINAL */}

          <motion.button
            type="button"
            className="nav-item-btn"
            onClick={() => navigate("/nasa")}
            aria-current={
              nasaExplorerActivo ? "page" : undefined
            }
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.97 }}
            transition={{
              duration: 0.2,
              ease: "easeOut"
            }}
          >
            <Orbit
              size={18}
              strokeWidth={1.8}
            />

            <span>NASA Explorer</span>
          </motion.button>

          {/* NUEVO: NASA APOD */}

          <motion.button
            type="button"
            className="nav-item-btn"
            onClick={() => navigate("/nasa/apod")}
            aria-current={
              nasaApodActivo ? "page" : undefined
            }
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.97 }}
            transition={{
              duration: 0.2,
              ease: "easeOut"
            }}
          >
            <Telescope
              size={18}
              strokeWidth={1.8}
            />

            <span>NASA APOD</span>
          </motion.button>

        </div>

        {/* =====================================
            ATLAS HUMANO 3D
        ===================================== */}

        <div className="nav-section">

          <p className="section-title">
            Exploración anatómica
          </p>

          <motion.button
            type="button"
            className="nav-item-btn"
            onClick={() => navigate("/atlas-humano")}
            aria-current={
              atlasActivo ? "page" : undefined
            }
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.97 }}
            transition={{
              duration: 0.2,
              ease: "easeOut"
            }}
          >
            <HeartPulse
              size={18}
              strokeWidth={1.8}
            />

            <span>Atlas Humano 3D</span>
          </motion.button>

        </div>

        {/* =====================================
            PROYECTOS
        ===================================== */}

        <div className="nav-section">

          <p className="section-title">
            Proyectos
          </p>

          <button
            type="button"
            className="nav-item-btn"
            onClick={onOpenCreateProject}
          >
            <FolderPlus
              size={18}
              strokeWidth={1.8}
            />

            <span>Nuevo proyecto</span>
          </button>

          <ul className="project-list-sidebar">

            {(projects || []).map((proj) => (

              <li
                key={proj.id}
                className="project-li-container"
              >

                <div
                  className="proj-label"
                  onClick={() => onOpenProject(proj)}
                  title={proj.name}
                >
                  <FolderClosed
                    size={17}
                    strokeWidth={1.7}
                  />

                  <span>{proj.name}</span>
                </div>

                <div
                  className="proj-menu-anchor"
                  onMouseEnter={() =>
                    setOpenMenuId(proj.id)
                  }
                  onMouseLeave={() =>
                    setOpenMenuId(null)
                  }
                >

                  <motion.button
                    type="button"
                    className="dots-btn"
                    aria-label={`Opciones de ${proj.name}`}
                    aria-expanded={openMenuId === proj.id}
                    title="Opciones"
                    onClick={(event) => {
                      event.stopPropagation();

                      setOpenMenuId(
                        openMenuId === proj.id
                          ? null
                          : proj.id
                      );
                    }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <Ellipsis
                      size={19}
                      strokeWidth={1.9}
                    />
                  </motion.button>

                  <AnimatePresence>

                    {openMenuId === proj.id && (

                      <motion.div
                        className="dots-dropdown"
                        initial={{
                          opacity: 0,
                          y: -6,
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
                          duration: 0.16,
                          ease: "easeOut"
                        }}
                      >

                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            onRenameProject(proj.id);
                            setOpenMenuId(null);
                          }}
                        >
                          <PenLine
                            size={16}
                            strokeWidth={1.8}
                          />

                          <span>Renombrar</span>
                        </button>

                        <button
                          type="button"
                          className="delete-opt"
                          onClick={(event) => {
                            event.stopPropagation();
                            onDeleteProject(proj.id);
                            setOpenMenuId(null);
                          }}
                        >
                          <Trash
                            size={16}
                            strokeWidth={1.8}
                          />

                          <span>Eliminar</span>
                        </button>

                      </motion.div>

                    )}

                  </AnimatePresence>

                </div>

              </li>

            ))}

          </ul>

        </div>

        {/* =====================================
            HISTORIAL DE CHATS
        ===================================== */}

        <ChatHistory
          chats={chats || []}
          projects={projects}
          currentChatId={currentChatId}
          openChatMenuId={openChatMenuId}
          setOpenChatMenuId={setOpenChatMenuId}
          onOpenChat={onOpenChat}
          onRenameChat={onRenameChat}
          onMoveChat={onMoveChat}
          onCreateProjectForChat={onCreateProjectForChat}
          onDeleteChat={onDeleteChat}
          isLoadingHistory={isLoadingHistory}
        />

      </nav>

      {/* =====================================
          PERFIL
      ===================================== */}

      <div className="sidebar-footer">

        <div className="user-profile">

          <div className="avatar">
            {user?.username
              ? user.username.substring(0, 2).toUpperCase()
              : "OR"}
          </div>

          <div className="user-profile-info">

            <span className="user-profile-name">
              {user?.username || "Orlando"}
            </span>

            <span className="user-profile-plan">
              SyntaxIA Gratis
            </span>

          </div>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;
