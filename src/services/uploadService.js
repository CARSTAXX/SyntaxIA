import { BACKEND_URL } from "../config/backend";
const API_URL = BACKEND_URL;


// ============================================================
// SUBIR ARCHIVOS
// ============================================================

export const uploadFiles = async (files) => {

  if (!files || files.length === 0) {
    return [];
  }

  const formData = new FormData();

  files.forEach((file) => {
    formData.append(
      "files",
      file
    );
  });


  const response = await fetch(
    `${API_URL}/api/upload`,
    {
      method: "POST",
      body: formData
    }
  );


  const data = await response.json();


  if (!response.ok) {
    throw new Error(
      data.error ||
      "Error subiendo archivos."
    );
  }


  return data.files || [];
};