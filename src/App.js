
import React, { Suspense, lazy } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  useNavigate,
  useParams
} from "react-router-dom";

// Componentes principales
import Index from "./components/Index";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

// Exploradores originales
import NasaExplorer from "./pages/NasaExplorer";
import SolarSystemExplorer from "./pages/SolarSystemExplorer";
import HumanAtlasExplorer from "./pages/HumanAtlasExplorer";

// Navegación móvil
import MobileBottomNav from "./components/layout/MobileBottomNav";

// Manejo de errores
import ErrorPage from "./components/ErrorPage";
import ErrorBoundary from "./components/ErrorBoundary";

// Nuevas vistas NASA APOD
// Carga diferida según la diapositiva 19
const ListaNASA = lazy(() => import("./views/ListaNASA"));
const DetalleNASA = lazy(() => import("./views/DetalleNASA"));

/* ==========================================
   LAYOUT PRINCIPAL DE SYNTAXIA
========================================== */

function SyntaxIALayout() {
  return (
    <>
      <Outlet />
      <MobileBottomNav />
    </>
  );
}

/* ==========================================
   PÁGINA DE LISTA NASA APOD
========================================== */

function PaginaListaNASA() {
  const navigate = useNavigate();

  const verDetalle = (id) => {
    navigate(`/nasa/apod/${encodeURIComponent(id)}`);
  };

  return (
    <ListaNASA onVerDetalle={verDetalle} />
  );
}

/* ==========================================
   PÁGINA DE DETALLE NASA APOD
========================================== */

function PaginaDetalleNASA() {
  const { id } = useParams();
  const navigate = useNavigate();

  const volver = () => {
    navigate("/nasa/apod");
  };

  return (
    <DetalleNASA
      id={id}
      onVolver={volver}
    />
  );
}

/* ==========================================
   APLICACIÓN PRINCIPAL
========================================== */

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <Suspense
          fallback={
            <div
              role="status"
              style={{
                padding: "40px 20px",
                textAlign: "center",
                color: "#00c8ff",
                background: "#031827",
                minHeight: "100vh"
              }}
            >
              Cargando SyntaxIA...
            </div>
          }
        >
          <Routes>

            {/* PÁGINAS CON NAVEGACIÓN INFERIOR */}

            <Route element={<SyntaxIALayout />}>

              {/* INICIO */}
              <Route
                path="/"
                element={<Index />}
              />

              {/* PANEL */}
              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

              {/* NASA ORIGINAL */}
              <Route
                path="/nasa"
                element={<NasaExplorer />}
              />

              {/* NUEVA LISTA NASA APOD */}
              <Route
                path="/nasa/apod"
                element={<PaginaListaNASA />}
              />

              {/* DETALLE NASA APOD */}
              <Route
                path="/nasa/apod/:id"
                element={<PaginaDetalleNASA />}
              />

              {/* SISTEMA SOLAR */}
              <Route
                path="/nasa/solar-system"
                element={<SolarSystemExplorer />}
              />

              {/* ATLAS HUMANO */}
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

            {/* PÁGINA 404 */}

            <Route
              path="*"
              element={<ErrorPage />}
            />

          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
}

export default App;
