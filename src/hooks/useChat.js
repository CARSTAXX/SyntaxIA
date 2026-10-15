import { useState } from "react";

import {
  getMessages,
  createProjectChat,
  sendChatMessage
} from "../services/chatService";

import {
  uploadFiles
} from "../services/uploadService";


const useChat = ({
  currentProjectId,
  currentChatId,
  setCurrentChatId,
  userId,
  onChatCreated
}) => {

  // ==========================================================
  // STATES
  // ==========================================================

  const [inputMessage, setInputMessage] =
    useState("");

  const [chatMessages, setChatMessages] =
    useState([]);

  const [isLoading, setIsLoading] =
    useState(false);

  const [selectedFiles, setSelectedFiles] =
    useState([]);


  // ==========================================================
  // CARGAR MENSAJES
  // ==========================================================

  const loadMessages = async (chatId) => {

    try {

      const data =
        await getMessages(chatId);


      if (data.success) {

        setChatMessages(
          data.messages || []
        );

      }


      return data;

    } catch (error) {

      console.error(
        "Error cargando mensajes:",
        error
      );

      return null;

    }

  };


  // ==========================================================
  // CREAR CHAT MANUALMENTE
  // ==========================================================

  const createChat = async (
    projectId = null
  ) => {

    try {

      const data =
        await createProjectChat(
          projectId,
          userId
        );


      if (data.success) {

        setCurrentChatId(
          data.chatId
        );


        await loadMessages(
          data.chatId
        );


        if (onChatCreated) {

          await onChatCreated(
            data.chatId
          );

        }

      }


      return data;

    } catch (error) {

      console.error(
        "Error creando chat:",
        error
      );

      return null;

    }

  };


  // ==========================================================
  // ENVIAR MENSAJE
  // ==========================================================

  const sendMessage = async () => {

    if (
      !inputMessage.trim() &&
      selectedFiles.length === 0
    ) {
      return;
    }


    /*
     * Ya NO exigimos currentProjectId.
     *
     * Un chat puede comenzar sin proyecto.
     * El backend lo creará automáticamente
     * al enviar el primer mensaje.
     */


    if (isLoading) {
      return;
    }


    const currentInput =
      inputMessage;


    const localSelectedFiles =
      selectedFiles.map((file) => ({
        name: file.name
      }));


    // ========================================================
    // SUBIR ARCHIVOS
    // ========================================================

    let uploadedFiles = [];


    try {

      uploadedFiles =
        await uploadFiles(
          selectedFiles
        );

    } catch (error) {

      console.error(
        "Error subiendo archivos:",
        error
      );

      uploadedFiles = [];

    }


    console.log(
      "Archivos enviados:",
      uploadedFiles
    );


    // ========================================================
    // MENSAJE LOCAL DEL USUARIO
    // ========================================================

    const userMsg = {

      role: "user",

      content:
        currentInput || "",

      attachments:
        uploadedFiles.length > 0
          ? uploadedFiles.map((file) => ({
              name:
                file.originalname ||
                file.filename
            }))
          : localSelectedFiles

    };


    setChatMessages(
      (previousMessages) => [
        ...previousMessages,
        userMsg
      ]
    );


    setInputMessage("");

    setIsLoading(true);


    // ========================================================
    // ENVIAR A SYNTAXIA
    // ========================================================

    try {

      const data =
        await sendChatMessage({

          message:
            currentInput ||
            `Analiza este archivo: ${uploadedFiles
              .map(
                (file) =>
                  file.originalname ||
                  file.filename
              )
              .join(", ")}`,

          files:
            uploadedFiles,

          projectId:
            currentProjectId || null,

          chatId:
            currentChatId || null,

          userId

        });


      // ======================================================
      // RESPUESTA IA
      // ======================================================

      if (data.success) {

        const aiMsg = {

          role: "assistant",

          content:
            data.aiResponse

        };


        setChatMessages(
          (previousMessages) => [
            ...previousMessages,
            aiMsg
          ]
        );


        // ====================================================
        // CHAT CREADO AUTOMÁTICAMENTE
        // ====================================================

        if (
          !currentChatId &&
          data.chatId
        ) {

          setCurrentChatId(
            data.chatId
          );


          /*
           * Avisamos al Dashboard para que
           * refresque inmediatamente el historial.
           */

          if (onChatCreated) {

            await onChatCreated(
              data.chatId
            );

          }

        }

      } else {

        const errorMsg = {

          role: "assistant",

          content:
            data.error ||
            data.message ||
            "Ocurrió un error."

        };


        setChatMessages(
          (previousMessages) => [
            ...previousMessages,
            errorMsg
          ]
        );

      }

    } catch (error) {

      console.error(error);


      setChatMessages(
        (previousMessages) => [
          ...previousMessages,
          {
            role: "assistant",
            content:
              "No pude conectarme al servidor."
          }
        ]
      );

    } finally {

      setIsLoading(false);

      setSelectedFiles([]);


      const fileInput =
        document.getElementById(
          "fileUpload"
        );


      if (fileInput) {
        fileInput.value = "";
      }

    }

  };


  // ==========================================================
  // LIMPIAR CHAT
  // ==========================================================

  const clearChat = () => {

    setChatMessages([]);

    setInputMessage("");

    setSelectedFiles([]);

  };


  // ==========================================================
  // RETURN
  // ==========================================================

  return {

    inputMessage,
    setInputMessage,

    chatMessages,
    setChatMessages,

    isLoading,

    selectedFiles,
    setSelectedFiles,

    loadMessages,
    createChat,
    sendMessage,
    clearChat

  };

};


export default useChat;