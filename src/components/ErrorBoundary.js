import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, House, RefreshCw } from "lucide-react";
import "./ErrorPage.css";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("SyntaxIA - Error de componente:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="syntaxia-error-page">
          <div className="syntaxia-error-card">
            <div className="syntaxia-error-icon">
              <AlertTriangle size={36} />
            </div>

            <div className="syntaxia-error-code">500</div>

            <h1>Algo salió mal</h1>

            <p>
              SyntaxIA encontró un problema inesperado.
              Puedes intentar recargar la página o regresar al inicio.
            </p>

            <div className="syntaxia-error-actions">
              <a href="/" className="syntaxia-error-primary">
                <House size={18} />
                Volver al inicio
              </a>

              <button
                type="button"
                className="syntaxia-error-secondary"
                onClick={() => window.location.reload()}
              >
                <RefreshCw size={18} />
                Reintentar
              </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;