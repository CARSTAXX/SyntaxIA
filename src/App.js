
import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

// Componentes existentes
import Index from './components/Index';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

// NASA Explorer
import NasaExplorer from './pages/NasaExplorer';

function App() {
  return (
    <Router>
      <Routes>

        {/* Landing Page */}
        <Route
          path="/"
          element={<Index />}
        />

        {/* Inicio de sesión */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Registro */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Dashboard de SyntaxIA */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* NASA Explorer */}
        <Route
          path="/nasa"
          element={<NasaExplorer />}
        />

        {/* Rutas desconocidas */}
        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>
    </Router>
  );
}

export default App;
