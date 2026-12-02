import { BACKEND_URL } from "../config/backend";
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo-syntaxia.png';
import '../styles/Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Iniciando sesión en SyntaxIA...");

        try {
            // Conexión al servidor de Node en el puerto 3001
            const response = await fetch(`${BACKEND_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (result.success) {
                console.log("Acceso concedido a SyntaxIA");
                
                // --- LÍNEA AGREGADA: GUARDAR USUARIO ---
                // Guardamos el objeto del usuario (id, username, email) para usarlo en el Dashboard
                localStorage.setItem('user', JSON.stringify(result.user));
                
                // Cambiamos la ruta para que mande al Dashboard
                navigate('/dashboard'); 
            } else {
                // Muestra el error específico (Contraseña incorrecta o Usuario no encontrado)
                alert("Error: " + result.message);
            }
        } catch (error) {
            console.error("Error de conexión:", error);
            alert("No se pudo conectar con el servidor de SyntaxIA.");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="logo-wrapper">
                    {/* El logo que procesamos para el equipo */}
                    <img src={logo} alt="SyntaxIA Logo" className="main-logo" />
                </div>
                
                <p className="subtitle">Acceso Seguro</p>
                
                <form onSubmit={handleSubmit} autoComplete="off">
                    <div className="input-group">
                        <input 
                            type="email" 
                            placeholder="Email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                        />
                    </div>
                    <div className="input-group">
                        <input 
                            type="password" 
                            placeholder="Contraseña" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                    </div>
                    <button type="submit" className="btn-shine">
                        INGRESAR
                    </button>
                </form>

                <div className="login-footer">
                    <button className="link-button" type="button">
                        ¿Olvidaste tu contraseña?
                    </button>
                    
                    <div className="divider"><span>o</span></div>

                    <p className="register-text">
                        ¿No tienes una cuenta? 
                        <button 
                            className="create-account-btn" 
                            onClick={() => navigate('/register')}
                        >
                            Regístrate aquí
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;