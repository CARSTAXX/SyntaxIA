
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, CheckCircle2 } from "lucide-react";

export default function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const checkInstalled = () => {
      setInstalled(
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true
      );
    };

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };

    const handleAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
    };

    checkInstalled();

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstallPrompt
    );

    window.addEventListener(
      "appinstalled",
      handleAppInstalled
    );

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );

      window.removeEventListener(
        "appinstalled",
        handleAppInstalled
      );
    };
  }, []);

  const handleInstall = async () => {
    if (installed) return;

    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;

        if (choice.outcome === "accepted") {
          setDeferredPrompt(null);
        }
      } catch (error) {
        console.error("Error al instalar SyntaxIA:", error);
      }

      return;
    }

    const isIOS =
      /iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isIOS) {
      alert(
        "Para instalar SyntaxIA en iPhone o iPad, abre el menú Compartir del navegador y selecciona 'Añadir a pantalla de inicio'."
      );
      return;
    }

    alert(
      "Para instalar SyntaxIA, busca la opción 'Instalar aplicación' en el menú de Chrome o Edge. En Android también puede aparecer 'Añadir a pantalla de inicio'. Si no aparece, comprueba los requisitos de instalación de la PWA."
    );
  };

  return (
    <motion.button
      type="button"
      className="index-install-button"
      onClick={handleInstall}
      disabled={installed}
      whileHover={
        installed ? {} : { y: -4, scale: 1.025 }
      }
      whileTap={
        installed ? {} : { scale: 0.97 }
      }
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        padding: "16px 25px",
        minHeight: "56px",
        borderRadius: "12px",
        border: "1px solid rgba(0, 210, 255, 0.35)",
        background: installed
          ? "#166534"
          : "linear-gradient(135deg, #00B8D9, #0865F2)",
        color: "#ffffff",
        fontWeight: 800,
        fontSize: "14px",
        cursor: installed ? "default" : "pointer",
        boxShadow: "0 10px 30px rgba(0, 145, 255, 0.20)"
      }}
    >
      {installed ? (
        <>
          <CheckCircle2 size={19} />
          SyntaxIA instalada
        </>
      ) : (
        <>
          <Download size={19} />
          Descargar SyntaxIA
        </>
      )}
    </motion.button>
  );
}
