import { BACKEND_URL } from "../config/backend";
const API_URL = BACKEND_URL;


// ============================================================
// OBTENER PROYECTOS
// ============================================================

export const getProjects = async (userId) => {
  const response = await fetch(
    `${API_URL}/projects/${userId}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error ||
      "Error cargando proyectos."
    );
  }

  return data;
};


// ============================================================
// CREAR PROYECTO
// ============================================================

export const createProject = async ({
  name,
  userId
}) => {
  const response = await fetch(
    `${API_URL}/create-project`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name,
        userId
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error ||
      "Error creando proyecto."
    );
  }

  return data;
};


// ============================================================
// OBTENER CHAT DEL PROYECTO
// ============================================================

export const getProjectChat = async (
  projectId
) => {
  const response = await fetch(
    `${API_URL}/project-chat/${projectId}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error ||
      "Error obteniendo chat del proyecto."
    );
  }

  return data;
};


// ============================================================
// OBTENER DOCUMENTOS DEL PROYECTO
// ============================================================

export const getProjectDocuments = async (
  projectId
) => {
  const response = await fetch(
    `${API_URL}/project-documents/${projectId}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error ||
      "Error cargando documentos."
    );
  }

  return data;
};


// ============================================================
// RENOMBRAR PROYECTO
// ============================================================

export const renameProject = async (
  projectId,
  name
) => {
  const response = await fetch(
    `${API_URL}/rename-project/${projectId}`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error ||
      "Error renombrando proyecto."
    );
  }

  return data;
};


// ============================================================
// ELIMINAR PROYECTO
// ============================================================

export const deleteProject = async (
  projectId
) => {
  const response = await fetch(
    `${API_URL}/delete-project/${projectId}`,
    {
      method: "DELETE"
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error ||
      "Error eliminando proyecto."
    );
  }

  return data;
};