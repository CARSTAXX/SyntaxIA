import { useEffect, useState } from "react";

import {
  getProjects,
  createProject,
  renameProject,
  deleteProject
} from "../services/projectService";


const useProjects = (userId) => {

  // ==========================================================
  // PROYECTOS
  // ==========================================================

  const [projects, setProjects] =
    useState([]);


  // ==========================================================
  // CARGAR PROYECTOS
  // ==========================================================

  useEffect(() => {

    if (!userId) {
      return;
    }


    getProjects(userId)
      .then((data) => {

        if (data.success) {

          setProjects(
            data.projects || []
          );

        }

      })
      .catch((error) => {

        console.error(
          "Error cargando proyectos:",
          error
        );

      });

  }, [userId]);


  // ==========================================================
  // CREAR PROYECTO
  // ==========================================================

  const addProject = async (name) => {

    try {

      const data =
        await createProject({
          name,
          userId
        });


      if (!data.success) {
        return null;
      }


      const newProject = {
        id: data.id,
        name
      };


      setProjects(
        (previousProjects) => [
          newProject,
          ...previousProjects
        ]
      );


      return newProject;

    } catch (error) {

      console.error(
        "Error creando proyecto:",
        error
      );

      return null;

    }

  };


  // ==========================================================
  // RENOMBRAR PROYECTO
  // ==========================================================

  const updateProjectName = async (
    id,
    name
  ) => {

    try {

      const data =
        await renameProject(
          id,
          name
        );


      if (!data.success) {
        return false;
      }


      setProjects(
        (previousProjects) =>
          previousProjects.map(
            (project) =>
              project.id === id
                ? {
                    ...project,
                    name
                  }
                : project
          )
      );


      return true;

    } catch (error) {

      console.error(
        "Error renombrando proyecto:",
        error
      );

      return false;

    }

  };


  // ==========================================================
  // ELIMINAR PROYECTO
  // ==========================================================

  const removeProject = async (id) => {

    try {

      const data =
        await deleteProject(id);


      if (!data.success) {
        return false;
      }


      setProjects(
        (previousProjects) =>
          previousProjects.filter(
            (project) =>
              project.id !== id
          )
      );


      return true;

    } catch (error) {

      console.error(
        "Error eliminando proyecto:",
        error
      );

      return false;

    }

  };


  // ==========================================================
  // RETURN
  // ==========================================================

  return {
    projects,
    addProject,
    updateProjectName,
    removeProject
  };

};


export default useProjects;