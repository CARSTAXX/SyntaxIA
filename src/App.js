
import React from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet
} from "react-router-dom";

// Componentes principales
import Index from "./components/Index";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

// Exploradores
import NasaExplorer from "./pages/NasaExplorer";
import SolarSystemExplorer from "./pages/SolarSystemExplorer";
import HumanAtlasExplorer from "./pages/HumanAtlasExplorer";

// Navegación móvil
import MobileBottomNav from "./components/layout/MobileBottomNav";

// Manejo de errores
import ErrorPage from "./components/ErrorPage";
import ErrorBoundary from "./components/ErrorBoundary";

/**
 * Layout principal de SyntaxIA.
 *
 * Muestra la barra de navegación inferior en las páginas
 * principales. Su visibilidad en escritorio o móvil
 * depende de los estilos de MobileBottomNav.
 */
function SyntaxIALayout() {
  return (
    <>
      <Outlet />
      <MobileBottomNav />
    </>
  );
}

/**
 * Aplicación principal de SyntaxIA.
 *
 * Incluye:
 * - Navegación con React Router.
 * - Barra inferior para páginas principales.
 * - Autenticación sin barra inferior.
 * - Página 404.
 * - Recuperación ante errores de renderizado.
 */
function App() {
  return (
    <Router>
      <ErrorBoundary>
        <Routes>
          {/* PÁGINAS CON NAVEGACIÓN INFERIOR */}
          <Route element={<SyntaxIALayout />}>
            <Route
              path="/"
              element={<Index />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/nasa"
              element={<NasaExplorer />}
            />

            <Route
              path="/nasa/solar-system"
              element={<SolarSystemExplorer />}
            />

            <Route
              path="/atlas-humano"
              element={<HumanAtlasExplorer />}
            />
          </Route>

          {/* AUTENTICACIÓN SIN BARRA INFERIOR */}
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* ERROR 404: RUTAS NO ENCONTRADAS */}
          <Route
            path="*"
            element={<ErrorPage />}
          />
        </Routes>
      </ErrorBoundary>
    </Router>
  );
}

export default App; 
