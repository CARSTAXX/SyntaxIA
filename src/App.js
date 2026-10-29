import React from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet
} from "react-router-dom";

import Index from "./components/Index";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

import NasaExplorer from "./pages/NasaExplorer";
import SolarSystemExplorer from "./pages/SolarSystemExplorer";
import HumanAtlasExplorer from "./pages/HumanAtlasExplorer";

import MobileBottomNav from "./components/layout/MobileBottomNav";

// Layout con barra inferior para páginas de SyntaxIA
function SyntaxIALayout() {
  return (
    <>
      <Outlet />
      <MobileBottomNav />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Páginas con barra de navegación móvil */}
        <Route element={<SyntaxIALayout />}>
          <Route path="/" element={<Index />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/nasa" element={<NasaExplorer />} />

          <Route
            path="/nasa/solar-system"
            element={<SolarSystemExplorer />}
          />

          <Route
            path="/atlas-humano"
            element={<HumanAtlasExplorer />}
          />
        </Route>

        {/* Autenticación sin barra inferior */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;