
import { useEffect, useState } from "react";
import "../styles/OnlineStatus.css";

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    () =>
      typeof navigator === "undefined" ||
      navigator.onLine
  );

  useEffect(() => {
    let activo = true;
    let comprobando = false;

    const comprobarConexion = async () => {
      if (!activo || comprobando) return;

      if (!navigator.onLine) {
        setIsOnline(false);
        return;
      }

      comprobando = true;

      try {
        await fetch("https://www.gstatic.com/generate_204", {
          cache: "no-store",
          mode: "no-cors",
        });

        if (activo) setIsOnline(true);
      } catch {
        if (activo) setIsOnline(false);
      } finally {
        comprobando = false;
      }
    };

    const handleOffline = () => setIsOnline(false);
    const handleOnline = () => comprobarConexion();

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    comprobarConexion();

    const intervalo = window.setInterval(
      comprobarConexion,
      2000
    );

    return () => {
      activo = false;
      window.clearInterval(intervalo);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  return isOnline;
}

function WifiIcon({ offline = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.55a11 11 0 0 1 14.08 0" />
      <path d="M8.5 16.1a6 6 0 0 1 7 0" />
      <path d="M12 20h.01" />
      {offline && (
        <path d="M3 3l18 18" />
      )}
    </svg>
  );
}

export function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="offline-banner" role="alert">
      Sin conexión. Puedes seguir navegando; las búsquedas
      en SyntaxIA esperarán a que vuelva la red.
    </div>
  );
}

export default function OnlineStatus() {
  const isOnline = useOnlineStatus();

  return (
    <div
      className={`online-status ${
        isOnline
          ? "online-status--online"
          : "online-status--offline"
      }`}
      role="status"
      aria-live="polite"
    >
      <WifiIcon offline={!isOnline} />

      <span>
        {isOnline ? "En línea" : "Sin conexión"}
      </span>
    </div>
  );
}
