import React, { useState } from "react";

const CreateProjectModal = ({
  isOpen,
  onClose,
  onCreate
}) => {
  const [tempName, setTempName] = useState("");

  if (!isOpen) {
    return null;
  }

  const handleCreateProject = () => {
    const projectName = tempName.trim();

    if (!projectName) {
      return;
    }

    onCreate(projectName);
    setTempName("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleCreateProject();
    }

    if (event.key === "Escape") {
      onClose();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="project-modal">
        <div className="modal-header-row">
          <h3>
            Crear proyecto
          </h3>

          <div className="modal-icons">
            <span className="icon-settings">
              ⚙️
            </span>

            <span
              className="icon-close"
              onClick={onClose}
            >
              ✕
            </span>
          </div>
        </div>

        <p className="modal-label">
          Nombre del proyecto
        </p>

        <div className="modal-input-wrapper">
          <span className="input-emoji">
            😊✨
          </span>

          <input
            type="text"
            placeholder="Mi proyecto increíble"
            value={tempName}
            onChange={(event) =>
              setTempName(event.target.value)
            }
            onKeyDown={handleKeyDown}
            autoFocus
          />
        </div>

        <div className="modal-info-box">
          <span className="info-icon">
            💡
          </span>

          <p>
            Los proyectos mantienen organizados los chats,
            mensajes y conversaciones.
          </p>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className={`btn-create-project ${
              tempName.trim()
                ? "active"
                : ""
            }`}
            onClick={handleCreateProject}
          >
            Crear proyecto
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateProjectModal;