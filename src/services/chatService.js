import { BACKEND_URL } from "../config/backend";
const API_URL = BACKEND_URL;


// ============================================================
// OBTENER MENSAJES
// ============================================================

export const getMessages = async (
  chatId
) => {

  const response = await fetch(
    `${API_URL}/messages/${chatId}`
  );

  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.error ||
      data.message ||
      "Error cargando mensajes."
    );

  }


  return data;

};


// ============================================================
// OBTENER CHATS DE UN PROYECTO
// ============================================================

export const getProjectChats = async (
  projectId
) => {

  const response = await fetch(
    `${API_URL}/chats/${projectId}`
  );

  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.error ||
      data.message ||
      "Error cargando chats."
    );

  }


  return data;

};


// ============================================================
// OBTENER HISTORIAL DE CHATS DEL USUARIO
// ============================================================

export const getUserChats = async (
  userId
) => {

  const response = await fetch(
    `${API_URL}/user-chats/${userId}`
  );

  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.error ||
      data.message ||
      "Error cargando historial de chats."
    );

  }


  return data;

};


// ============================================================
// CREAR CHAT
// ============================================================

export const createProjectChat = async (
  projectId,
  userId
) => {

  const response = await fetch(
    `${API_URL}/create-chat`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        projectId:
          projectId || null,

        userId
      })
    }
  );

  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.error ||
      data.message ||
      "Error creando chat."
    );

  }


  return data;

};


// ============================================================
// RENOMBRAR CHAT
// ============================================================

export const renameChat = async (
  chatId,
  title
) => {

  const response = await fetch(
    `${API_URL}/rename-chat/${chatId}`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        title
      })
    }
  );

  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.error ||
      data.message ||
      "Error renombrando chat."
    );

  }


  return data;

};


// ============================================================
// MOVER CHAT A OTRO PROYECTO
// ============================================================

export const moveChat = async (
  chatId,
  projectId
) => {

  const response = await fetch(
    `${API_URL}/move-chat/${chatId}`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        projectId
      })
    }
  );

  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.error ||
      data.message ||
      "Error moviendo chat."
    );

  }


  return data;

};


// ============================================================
// ELIMINAR CHAT
// ============================================================

export const deleteChat = async (
  chatId
) => {

  const response = await fetch(
    `${API_URL}/delete-chat/${chatId}`,
    {
      method: "DELETE"
    }
  );

  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.error ||
      data.message ||
      "Error eliminando chat."
    );

  }


  return data;

};


// ============================================================
// ENVIAR MENSAJE A SYNTAXIA
// ============================================================

export const sendChatMessage = async ({
  message,
  files = [],
  projectId = null,
  chatId = null,
  userId
}) => {

  const response = await fetch(
    `${API_URL}/api/chat`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message,
        files,

        projectId:
          projectId || null,

        chatId:
          chatId || null,

        userId
      })
    }
  );

  const data =
    await response.json();


  if (!response.ok) {

    throw new Error(
      data.error ||
      data.message ||
      "Error enviando mensaje."
    );

  }


  return data;

};