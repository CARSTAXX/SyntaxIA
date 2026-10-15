import React, {
  useEffect,
  useState
} from "react";

import "../styles/Dashboard.css";

import Memberships from "./Memberships";

import CreateProjectModal from "./dashboard/CreateProjectModal";
import Sidebar from "./dashboard/Sidebar";
import ChatMessage from "./dashboard/ChatMessage";
import ChatInput from "./dashboard/ChatInput";
import DashboardHeader from "./dashboard/DashboardHeader";
import WelcomeView from "./dashboard/WelcomeView";

import {
  getProjectChat
} from "../services/projectService";

import {
  FRASES_BIENVENIDA
} from "../constants/dashboardConstants";

import useProjects from "../hooks/useProjects";
import useChat from "../hooks/useChat";
import useChatHistory from "../hooks/useChatHistory";


// ============================================================
// DASHBOARD
// ============================================================

const Dashboard = () => {

  // ==========================================================
  // STATES
  // ==========================================================

  const [isSidebarOpen, setSidebarOpen] =
    useState(true);

  const [saludo, setSaludo] =
    useState("");

  const [view, setView] =
    useState("landing");

  const [
    currentProjectId,
    setCurrentProjectId
  ] = useState(null);

  const [
    currentChatId,
    setCurrentChatId
  ] = useState(null);

  const [isModalOpen, setModalOpen] =
    useState(false);

  const [openMenuId, setOpenMenuId] =
    useState(null);

  const [
    openChatMenuId,
    setOpenChatMenuId
  ] = useState(null);


  // ==========================================================
  // USUARIO
  // ==========================================================

  const userString =
    localStorage.getItem("user");

  const user =
    userString
      ? JSON.parse(userString)
      : null;

  const userId =
    user
      ? user.id
      : 1;


  // ==========================================================
  // PROYECTOS
  // ==========================================================

  const {
    projects,
    addProject,
    updateProjectName,
    removeProject
  } = useProjects(userId);


  // ==========================================================
  // HISTORIAL
  // IMPORTANTE: VA ANTES DE useChat
  // ==========================================================

  const {
    chats,
    isLoadingHistory,
    loadChatHistory,
    updateChatName,
    moveChatToProject,
    removeChat
  } = useChatHistory(userId);


  // ==========================================================
  // CHAT
  // ==========================================================

  const {
    inputMessage,
    setInputMessage,

    chatMessages,

    isLoading,

    selectedFiles,
    setSelectedFiles,

    loadMessages,
    createChat,
    sendMessage,
    clearChat
  } = useChat({
    currentProjectId,
    currentChatId,
    setCurrentChatId,
    userId,

    onChatCreated:
      loadChatHistory
  });


  // ==========================================================
  // FRASE RANDOM
  // ==========================================================

  useEffect(() => {

    const fraseAleatoria =
      FRASES_BIENVENIDA[
        Math.floor(
          Math.random() *
          FRASES_BIENVENIDA.length
        )
      ];

    setSaludo(
      fraseAleatoria
    );

  }, []);


  // ==========================================================
  // SIDEBAR
  // ==========================================================

  const toggleSidebar = () => {

    setSidebarOpen(
      (previousState) =>
        !previousState
    );

  };


  // ==========================================================
  // NUEVO CHAT
  // ==========================================================

  const handleNewChat = () => {

    /*
     * No creamos nada todavía en MySQL.
     *
     * El backend creará el chat cuando
     * el usuario envíe el primer mensaje.
     */

    clearChat();

    setCurrentChatId(
      null
    );

    setCurrentProjectId(
      null
    );

    setOpenChatMenuId(
      null
    );

    setView(
      "landing"
    );

  };


  // ==========================================================
  // CREAR PROYECTO
  // ==========================================================

  const handleCreateProject = async (
    name
  ) => {

    const newProject =
      await addProject(name);


    if (!newProject) {
      return;
    }


    setCurrentProjectId(
      newProject.id
    );

    setCurrentChatId(
      null
    );

    setView(
      "project"
    );

    setModalOpen(
      false
    );

    clearChat();


    /*
     * Conservamos el comportamiento actual:
     * al crear un proyecto también se crea
     * su primer chat.
     */

    const data =
      await createChat(
        newProject.id
      );


    if (data?.success) {

      await loadChatHistory();

    }

  };


  // ==========================================================
  // ABRIR PROYECTO
  // ==========================================================

  const openProject = async (
    proj
  ) => {

    setCurrentProjectId(
      proj.id
    );

    setView(
      "project"
    );

    setOpenChatMenuId(
      null
    );


    try {

      const data =
        await getProjectChat(
          proj.id
        );


      if (
        data.success &&
        data.chat
      ) {

        setCurrentChatId(
          data.chat.id
        );


        await loadMessages(
          data.chat.id
        );

      } else {

        const newChat =
          await createChat(
            proj.id
          );


        if (newChat?.success) {

          await loadChatHistory();

        }

      }

    } catch (error) {

      console.error(
        "Error abriendo proyecto:",
        error
      );

    }

  };


  // ==========================================================
  // ABRIR CHAT DEL HISTORIAL
  // ==========================================================

  const handleOpenChat = async (
    chat
  ) => {

    setCurrentProjectId(
      chat.project_id || null
    );

    setCurrentChatId(
      chat.id
    );

    setView(
      "project"
    );

    setOpenChatMenuId(
      null
    );


    await loadMessages(
      chat.id
    );

  };


  // ==========================================================
  // RENOMBRAR CHAT
  // ==========================================================

  const handleRenameChat = async (
    chat
  ) => {

    const nuevoNombre =
      window.prompt(
        "Nuevo nombre del chat:",
        chat.title || ""
      );


    if (
      !nuevoNombre ||
      !nuevoNombre.trim()
    ) {
      return;
    }


    const success =
      await updateChatName(
        chat.id,
        nuevoNombre.trim()
      );


    if (success) {

      setOpenChatMenuId(
        null
      );

    }

  };


  // ==========================================================
  // MOVER CHAT
  // ==========================================================

  const handleMoveChat = async (
    chat,
    project
  ) => {

    if (
      Number(chat.project_id) ===
      Number(project.id)
    ) {
      return;
    }


    const success =
      await moveChatToProject(
        chat.id,
        project.id
      );


    if (!success) {
      return;
    }


    if (
      Number(currentChatId) ===
      Number(chat.id)
    ) {

      setCurrentProjectId(
        project.id
      );

    }


    setOpenChatMenuId(
      null
    );

  };


  // ==========================================================
  // NUEVO PROYECTO DESDE MENÚ DE CHAT
  // ==========================================================

  const handleCreateProjectForChat = (
    chat
  ) => {

    /*
     * Por ahora abrimos el modal.
     *
     * Después conectaremos el movimiento
     * automático del chat al proyecto
     * recién creado.
     */

    setOpenChatMenuId(
      null
    );

    setModalOpen(
      true
    );

  };


  // ==========================================================
  // ELIMINAR CHAT
  // ==========================================================

  const handleDeleteChat = async (
    chat
  ) => {

    if (
      !window.confirm(
        `¿Eliminar "${
          chat.title ||
          "Nuevo Chat"
        }"?`
      )
    ) {
      return;
    }


    const success =
      await removeChat(
        chat.id
      );


    if (!success) {
      return;
    }


    setOpenChatMenuId(
      null
    );


    if (
      Number(currentChatId) ===
      Number(chat.id)
    ) {

      clearChat();

      setCurrentChatId(
        null
      );

      setCurrentProjectId(
        null
      );

      setView(
        "landing"
      );

    }

  };


  // ==========================================================
  // ELIMINAR PROYECTO
  // ==========================================================

  const handleDeleteProject = async (
    id
  ) => {

    if (
      !window.confirm(
        "¿Eliminar este proyecto?"
      )
    ) {
      return;
    }


    const success =
      await removeProject(
        id
      );


    if (!success) {
      return;
    }


    setView(
      "landing"
    );

    clearChat();

    setCurrentProjectId(
      null
    );

    setCurrentChatId(
      null
    );

    setOpenMenuId(
      null
    );

    setOpenChatMenuId(
      null
    );


    await loadChatHistory();

  };


  // ==========================================================
  // RENOMBRAR PROYECTO
  // ==========================================================

  const handleRenameProject = async (
    id
  ) => {

    const nuevoNombre =
      window.prompt(
        "Nuevo nombre del proyecto:"
      );


    if (
      !nuevoNombre ||
      !nuevoNombre.trim()
    ) {
      return;
    }


    const cleanName =
      nuevoNombre.trim();


    const success =
      await updateProjectName(
        id,
        cleanName
      );


    if (success) {

      setOpenMenuId(
        null
      );

      await loadChatHistory();

    }

  };


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <div
      className={`syntaxia-container ${
        isSidebarOpen
          ? "sidebar-open"
          : "sidebar-closed"
      }`}
    >

      {/* =====================================================
          MODAL
      ===================================================== */}

      <CreateProjectModal
        isOpen={isModalOpen}

        onClose={() =>
          setModalOpen(false)
        }

        onCreate={
          handleCreateProject
        }
      />


      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <Sidebar
        isSidebarOpen={
          isSidebarOpen
        }

        onToggleSidebar={
          toggleSidebar
        }

        onNewChat={
          handleNewChat
        }

        onOpenCreateProject={() =>
          setModalOpen(true)
        }

        projects={
          projects
        }

        onOpenProject={
          openProject
        }

        openMenuId={
          openMenuId
        }

        setOpenMenuId={
          setOpenMenuId
        }

        onRenameProject={
          handleRenameProject
        }

        onDeleteProject={
          handleDeleteProject
        }

        chats={
          chats
        }

        currentChatId={
          currentChatId
        }

        openChatMenuId={
          openChatMenuId
        }

        setOpenChatMenuId={
          setOpenChatMenuId
        }

        onOpenChat={
          handleOpenChat
        }

        onRenameChat={
          handleRenameChat
        }

        onMoveChat={
          handleMoveChat
        }

        onCreateProjectForChat={
          handleCreateProjectForChat
        }

        onDeleteChat={
          handleDeleteChat
        }

        isLoadingHistory={
          isLoadingHistory
        }

        user={
          user
        }
      />


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="syntaxia-main">

        <DashboardHeader
          isSidebarOpen={
            isSidebarOpen
          }

          onToggleSidebar={
            toggleSidebar
          }

          onOpenMemberships={() =>
            setView("memberships")
          }
        />


        {view === "memberships" ? (

          <Memberships
            userId={
              userId
            }

            isSidebarOpen={
              isSidebarOpen
            }
          />

        ) : (

          <section className="chat-area-wrapper">

            <div className="messages-container">

              <WelcomeView
                visible={
                  view === "landing" &&
                  chatMessages.length === 0
                }

                saludo={
                  saludo
                }
              />


              {chatMessages.map(
                (message, index) => (

                  <ChatMessage
                    key={index}
                    message={message}
                  />

                )
              )}


              {isLoading && (

                <div className="message-bubble assistant">

                  <p>
                    SyntaxIA está pensando...
                  </p>

                </div>

              )}

            </div>


            <ChatInput
              inputMessage={
                inputMessage
              }

              setInputMessage={
                setInputMessage
              }

              selectedFiles={
                selectedFiles
              }

              setSelectedFiles={
                setSelectedFiles
              }

              isLoading={
                isLoading
              }

              onSendMessage={
                sendMessage
              }
            />

          </section>

        )}

      </main>

    </div>

  );

};


export default Dashboard;