
import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";

export default function InstallPWA() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const checkInstalled = () => {
      setInstalled(
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true
      );
    };

    checkInstalled();

    const handleBeforeInstall = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstall
    );

    window.addEventListener(
      "appinstalled",
      handleInstalled
    );

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstall
      );
      window.removeEventListener(
        "appinstalled",
        handleInstalled
      );
    };
  }, []);

  const handleInstall = async () => {
    if (installed) return;

    if (installPrompt) {
      await installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
      return;
    }

    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent);

    if (isIOS) {
      alert(
        "Para instalar SyntaxIA en iPhone: abre el menú Compartir y selecciona 'Añadir a pantalla de inicio'."
      );
    } else {
      alert(
        "Para instalar SyntaxIA, abre el menú de Chrome y selecciona 'Instalar SyntaxIA' o 'Añadir a pantalla de inicio'. Si no aparece, comprueba que la PWA cumple los requisitos de instalación."
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleInstall}
      disabled={installed}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        padding: "18px 25px",
        border: "1px solid rgba(0, 255, 200, 0.25)",
        borderRadius: "12px",
        background: installed
          ? "#334155"
          : "linear-gradient(135deg, #00b89c, #007dba)",
        color: "#ffffff",
        fontWeight: 800,
        cursor: installed ? "default" : "pointer",
        boxShadow: "0 8px 30px rgba(0, 190, 180, 0.2)"
      }}
    >
      <Download size={20} />
      {installed ? "SyntaxIA instalada" : "Descargar SyntaxIA"}
    </button>
  );
}
