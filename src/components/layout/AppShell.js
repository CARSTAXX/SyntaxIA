
import React from "react";

/**
 * SyntaxIA App Shell
 *
 * Estructura visual reutilizable.
 * No administra proyectos, chats ni datos del usuario.
 * Toda esa lógica permanece en Dashboard.js.
 */
const AppShell = ({
  isSidebarOpen = true,
  sidebar,
  header,
  children
}) => {
  return (
    <div
      className={`syntaxia-container ${
        isSidebarOpen
          ? "sidebar-open"
          : "sidebar-closed"
      }`}
    >
      {sidebar}

      <main className="syntaxia-main">
        {header}
        {children}
      </main>
    </div>
  );
};

export default AppShell;
