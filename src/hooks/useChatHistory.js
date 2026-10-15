import {
  useCallback,
  useEffect,
  useState
} from "react";

import {
  getUserChats,
  renameChat,
  moveChat,
  deleteChat
} from "../services/chatService";


const useChatHistory = (userId) => {

  // ==========================================================
  // STATES
  // ==========================================================

  const [chats, setChats] =
    useState([]);

  const [isLoadingHistory, setIsLoadingHistory] =
    useState(false);


  // ==========================================================
  // CARGAR HISTORIAL
  // ==========================================================

  const loadChatHistory =
    useCallback(async () => {

      if (!userId) {
        setChats([]);
        return;
      }


      setIsLoadingHistory(true);


      try {

        const data =
          await getUserChats(userId);


        if (data.success) {

          setChats(
            data.chats || []
          );

        }

      } catch (error) {

        console.error(
          "Error cargando historial de chats:",
          error
        );

      } finally {

        setIsLoadingHistory(false);

      }

    }, [userId]);


  // ==========================================================
  // CARGAR AL INICIAR
  // ==========================================================

  useEffect(() => {

    loadChatHistory();

  }, [loadChatHistory]);


  // ==========================================================
  // RENOMBRAR CHAT
  // ==========================================================

  const updateChatName = async (
    chatId,
    title
  ) => {

    const cleanTitle =
      title?.trim();


    if (!cleanTitle) {
      return false;
    }


    try {

      const data =
        await renameChat(
          chatId,
          cleanTitle
        );


      if (!data.success) {
        return false;
      }


      setChats(
        (previousChats) =>
          previousChats.map(
            (chat) =>
              chat.id === chatId
                ? {
                    ...chat,
                    title: cleanTitle
                  }
                : chat
          )
      );


      return true;

    } catch (error) {

      console.error(
        "Error renombrando chat:",
        error
      );

      return false;

    }

  };


  // ==========================================================
  // MOVER CHAT
  // ==========================================================

  const moveChatToProject = async (
    chatId,
    projectId
  ) => {

    try {

      const data =
        await moveChat(
          chatId,
          projectId
        );


      if (!data.success) {
        return false;
      }


      /*
       * Recargamos el historial porque el backend
       * también devuelve el nombre del proyecto
       * mediante el JOIN con projects.
       */

      await loadChatHistory();


      return true;

    } catch (error) {

      console.error(
        "Error moviendo chat:",
        error
      );

      return false;

    }

  };


  // ==========================================================
  // ELIMINAR CHAT
  // ==========================================================

  const removeChat = async (
    chatId
  ) => {

    try {

      const data =
        await deleteChat(chatId);


      if (!data.success) {
        return false;
      }


      setChats(
        (previousChats) =>
          previousChats.filter(
            (chat) =>
              chat.id !== chatId
          )
      );


      return true;

    } catch (error) {

      console.error(
        "Error eliminando chat:",
        error
      );

      return false;

    }

  };


  // ==========================================================
  // RETURN
  // ==========================================================

  return {

    chats,

    isLoadingHistory,

    loadChatHistory,

    updateChatName,

    moveChatToProject,

    removeChat

  };

};


export default useChatHistory;