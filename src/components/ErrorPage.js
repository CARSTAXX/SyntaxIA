import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, House, RefreshCw } from "lucide-react";
import "./ErrorPage.css";

export default function ErrorPage({
  title = "Página no encontrada",
  message = "La página que buscas no existe o fue movida.",
  code = "404",
  showReload = false
}) {
  return (
    <main className="syntaxia-error-page">
      <div className="syntaxia-error-card">
        <div className="syntaxia-error-icon">
          <AlertTriangle size={36} />
        </div>

        <div className="syntaxia-error-code">{code}</div>

        <h1>{title}</h1>
        <p>{message}</p>

        <div className="syntaxia-error-actions">
          <Link to="/" className="syntaxia-error-primary">
            <House size={18} />
            Volver al inicio
          </Link>

          {showReload && (
            <button
              type="button"
              className="syntaxia-error-secondary"
              onClick={() => window.location.reload()}
            >
              <RefreshCw size={18} />
              Reintentar
            </button>
          )}
        </div>
      </div>
    </main>
  );
}