import React from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Index from "./components/Index";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

import NasaExplorer from "./pages/NasaExplorer";
import SolarSystemExplorer from "./pages/SolarSystemExplorer";
import HumanAtlasExplorer from "./pages/HumanAtlasExplorer";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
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

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;