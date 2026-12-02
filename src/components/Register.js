import { BACKEND_URL } from "../config/backend";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

const Register = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: ""
  });

  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    setIsLoading(true);

    try {
      const response = await fetch(`${BACKEND_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        alert(
          result.message ||
          "Cuenta creada correctamente. Se asignó el plan gratuito de SyntaxIA."
        );

        navigate("/login");
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      console.error("Error al registrar usuario:", error);

      alert("No se pudo conectar con el servidor.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="hero-title">
          Crear Cuenta
        </h2>

        <p className="subtitle">
          Únete a la revolución de SyntaxIA
        </p>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <input
              name="nombre"
              type="text"
              placeholder="Nombre completo"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              name="email"
              type="email"
              placeholder="Correo electrónico"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              name="password"
              type="password"
              placeholder="Contraseña"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn-shine"
            disabled={isLoading}
          >
            {isLoading
              ? "CREANDO CUENTA..."
              : "REGISTRARME"}
          </button>
        </form>

        <div className="login-footer">
          <div className="divider">
            <span>o</span>
          </div>

          <button
            className="link-button"
            onClick={() => navigate("/login")}
            type="button"
          >
            ¿Ya tienes cuenta? Inicia sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;