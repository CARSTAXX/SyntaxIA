import React from "react";

import {
  PanelLeftOpen,
  Sparkles
} from "lucide-react";

import {
  AnimatePresence,
  motion
} from "motion/react";


const DashboardHeader = ({
  isSidebarOpen,
  onToggleSidebar,
  onOpenMemberships
}) => {

  return (

    <header className="main-header">

      {/* =====================================================
          IZQUIERDA
      ===================================================== */}

      <div className="header-left">

        <AnimatePresence>

          {!isSidebarOpen && (

            <motion.button
              type="button"
              className="open-trigger-floating"
              onClick={onToggleSidebar}
              aria-label="Abrir barra lateral"
              title="Abrir barra lateral"

              initial={{
                opacity: 0,
                x: -10,
                scale: 0.9
              }}

              animate={{
                opacity: 1,
                x: 0,
                scale: 1
              }}

              exit={{
                opacity: 0,
                x: -8,
                scale: 0.9
              }}

              whileHover={{
                scale: 1.06
              }}

              whileTap={{
                scale: 0.92
              }}

              transition={{
                duration: 0.2,
                ease: "easeOut"
              }}
            >

              <PanelLeftOpen
                size={20}
                strokeWidth={1.8}
              />

            </motion.button>

          )}

        </AnimatePresence>

      </div>


      {/* =====================================================
          ACCESO TOTAL
      ===================================================== */}

      <div className="plus-btn-container">

        <motion.button
          type="button"
          className="plus-btn"
          onClick={onOpenMemberships}

          whileHover={{
            scale: 1.03,
            y: -1
          }}

          whileTap={{
            scale: 0.96
          }}

          transition={{
            type: "spring",
            stiffness: 400,
            damping: 22
          }}
        >

          <Sparkles
            size={16}
            strokeWidth={2}
          />

          <span>
            Acceso Total
          </span>

        </motion.button>

      </div>

    </header>

  );

};


export default DashboardHeader;