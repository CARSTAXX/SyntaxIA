import React, {
  useEffect,
  useRef,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  ArrowRight,
  BrainCircuit,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Download,
  FileText,
  FolderKanban,
  History,
  Layers3,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap
} from "lucide-react";

import {
  motion,
  useScroll,
  useTransform
} from "motion/react";

import "../styles/Index.css";
import OnlineStatus, {
  OfflineBanner
} from "./OnlineStatus";



// ============================================================
// DATOS
// ============================================================

const features = [
  {
    icon: Code2,
    title: "Genera y analiza código",
    description:
      "Crea, mejora y comprende código con ayuda de inteligencia artificial."
  },
  {
    icon: FileText,
    title: "Trabaja con documentos",
    description:
      "Analiza archivos y utiliza su contenido directamente dentro de tus proyectos."
  },
  {
    icon: FolderKanban,
    title: "Proyectos inteligentes",
    description:
      "Organiza conversaciones, archivos e ideas sin perder el contexto."
  },
  {
    icon: BrainCircuit,
    title: "Memoria contextual",
    description:
      "SyntaxIA mantiene el contexto de tus conversaciones y proyectos."
  }
];


const developerBenefits = [
  "Chat inteligente y contextual",
  "Gestión de proyectos",
  "Análisis de documentos y archivos",
  "Historial de conversaciones",
  "Memoria para mantener el contexto"
];


const workflowSteps = [
  {
    number: "01",
    icon: Sparkles,
    title: "Describe tu idea",
    description:
      "Cuéntale a SyntaxIA qué quieres crear, resolver o mejorar."
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Trabaja con SyntaxIA",
    description:
      "Recibe ideas, contexto, explicaciones y código mientras avanzas."
  },
  {
    number: "03",
    icon: Rocket,
    title: "Construye y mejora",
    description:
      "Itera sobre tu proyecto sin perder conversaciones ni contexto."
  }
];


const tools = [
  {
    icon: BrainCircuit,
    title: "IA contextual",
    description:
      "Respuestas conectadas con el contexto de tu trabajo."
  },
  {
    icon: FolderKanban,
    title: "Proyectos",
    description:
      "Organiza chats, archivos e ideas en un mismo lugar."
  },
  {
    icon: FileText,
    title: "Documentos",
    description:
      "Trabaja con información y archivos dentro de SyntaxIA."
  },
  {
    icon: History,
    title: "Historial",
    description:
      "Retoma conversaciones anteriores cuando lo necesites."
  },
  {
    icon: Layers3,
    title: "Espacios de trabajo",
    description:
      "Mantén tus conversaciones separadas y organizadas."
  },
  {
    icon: ShieldCheck,
    title: "Control",
    description:
      "Una experiencia diseñada alrededor de tu espacio personal sin interrupciones."
  }
];


// ============================================================
// ANIMACIONES
// ============================================================

const sectionContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};


const revealItem = {
  hidden: {
    opacity: 0,
    y: 34,
    scale: 0.975
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,

    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};


// Configuración reutilizable.
// once:false permite repetir la animación al volver a entrar.
const repeatViewport = {
  once: false,
  amount: 0.2
};


// ============================================================
// BOTÓN DE INSTALACIÓN PWA
// ============================================================

function InstallPWAButton() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const handleBeforeInstall = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };

    setInstalled(
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );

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
      try {
        await installPrompt.prompt();
        await installPrompt.userChoice;
        setInstallPrompt(null);
      } catch (error) {
        console.error("Error al instalar SyntaxIA:", error);
      }
      return;
    }

    const isIOS = /iPhone|iPad|iPod/i.test(
      navigator.userAgent
    );

    alert(
      isIOS
        ? "Abre Compartir y selecciona 'Añadir a pantalla de inicio'."
        : "Abre el menú de Chrome o Edge y busca 'Instalar SyntaxIA' o 'Añadir a pantalla de inicio'."
    );
  };

  return (
    <motion.button
      type="button"
      className="index-install-button"
      onClick={handleInstall}
      disabled={installed}
      whileHover={installed ? {} : { y: -4, scale: 1.025 }}
      whileTap={installed ? {} : { scale: 0.97 }}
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


// ============================================================
// COMPONENTE
// ============================================================

const Index = () => {

  const navigate =
    useNavigate();

  const featuresRef =
    useRef(null);

  const demoRef =
    useRef(null);

  const [scrolled, setScrolled] =
    useState(false);

  // ==========================================================
  // NAVBAR AL HACER SCROLL
  // ==========================================================

  useEffect(() => {

    const handleScroll = () => {

      setScrolled(
        window.scrollY > 30
      );

    };


    handleScroll();


    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true
      }
    );


    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };

  }, []);


  // ==========================================================
  // PARALLAX HERO
  // ==========================================================

  const {
    scrollY
  } = useScroll();


  const heroY =
    useTransform(
      scrollY,
      [0, 700],
      [0, 95]
    );


  const heroOpacity =
    useTransform(
      scrollY,
      [0, 620],
      [1, 0.25]
    );


  const leftFloatY =
    useTransform(
      scrollY,
      [0, 650],
      [0, -65]
    );


  const rightFloatY =
    useTransform(
      scrollY,
      [0, 650],
      [0, 55]
    );


  // ==========================================================
  // SCROLL SUAVE
  // ==========================================================

  const scrollTo = (ref) => {

    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  };


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <div className="index-page">

      {/* =====================================================
          FONDO
      ===================================================== */}

      <div
        className="index-background"
        aria-hidden="true"
      >

        <div className="index-stars" />

        <div className="index-noise" />


        <div
          className="
            background-orb
            background-orb-one
          "
        />


        <div
          className="
            background-orb
            background-orb-two
          "
        />

      </div>


      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <motion.nav
        className={`index-navbar ${
          scrolled
            ? "is-scrolled"
            : ""
        }`}
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1]
        }}
      >

        <button
          type="button"
          className="index-logo"
          aria-label="Ir al inicio"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth"
            })
          }
        >

          <Code2
            size={27}
            strokeWidth={2.2}
          />


         
          <span>
            Syntax<span>IA</span>
          </span>

        </button>

        <OnlineStatus />

      
      </motion.nav>

      {/* Aviso debajo de la barra de navegación */}
      <OfflineBanner />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="index-hero">


        <div
          className="hero-perspective-grid"
          aria-hidden="true"
        />


        <motion.div
          className="
            hero-float-card
            hero-float-left
          "
          style={{
            y: leftFloatY
          }}
          initial={{
            opacity: 0,
            x: -55,
            rotate: -7
          }}
          animate={{
            opacity: 1,
            x: 0,
            rotate: -4
          }}
          transition={{
            delay: 0.75,
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1]
          }}
        >

          <div className="hero-float-icon">
            <Code2 size={21} />
          </div>


          <div>

            <strong>
              Ideas
            </strong>

            <span>
              Código
            </span>

            <span>
              Soluciones
            </span>

          </div>

        </motion.div>


        <motion.div
          className="
            hero-float-card
            hero-float-right
          "
          style={{
            y: rightFloatY
          }}
          initial={{
            opacity: 0,
            x: 55,
            rotate: 7
          }}
          animate={{
            opacity: 1,
            x: 0,
            rotate: 4
          }}
          transition={{
            delay: 0.85,
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1]
          }}
        >

          <div className="hero-float-icon">
            <Layers3 size={21} />
          </div>


          <div>

            <strong>
              Proyectos
            </strong>

            <span>
              Documentos
            </span>

            <span>
              Memoria
            </span>

          </div>

        </motion.div>


        <motion.div
          className="
            hero-float-card
            hero-float-small
          "
          initial={{
            opacity: 0,
            x: 45,
            y: 25
          }}
          animate={{
            opacity: 1,
            x: 0,
            y: 0
          }}
          transition={{
            delay: 1,
            duration: 0.8
          }}
        >

          <div className="hero-float-icon">
            <Zap size={20} />
          </div>


          <div>

            <strong>
              Desarrollo
            </strong>

            <span>
              más inteligente
            </span>

          </div>

        </motion.div>

       {/* =====================================================
    CUARTA TARJETA FLOTANTE — INNOVACIÓN
===================================================== */}

<motion.div
  className="hero-float-card hero-float-innovation"
  style={{
    y: leftFloatY
  }}
  initial={{
    opacity: 0,
    x: -55,
    rotate: -7
  }}
  animate={{
    opacity: 1,
    x: 0,
    rotate: -4
  }}
  transition={{
    delay: 1.1,
    duration: 0.85,
    ease: [0.22, 1, 0.36, 1]
  }}
>
  <div className="hero-float-icon">
    <BrainCircuit size={21} />
  </div>

  <div>
    <strong>Innovación</strong>
    <span>Inteligencia artificial</span>
    <span>Nuevas soluciones</span>
  </div>
</motion.div>
        <motion.div
          className="index-hero-content"
          style={{
            y: heroY,
            opacity: heroOpacity
          }}
        >

          <motion.div
            className="index-eyebrow"
            initial={{
              opacity: 0,
              y: 16
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.15,
              duration: 0.6
            }}
          >

            <Sparkles size={15} />

            Inteligencia para construir ING MARCOS

          </motion.div>


          <motion.h1
            initial={{
              opacity: 0,
              y: 38,
              filter: "blur(10px)"
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)"
            }}
            transition={{
              delay: 0.22,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1]
            }}
          >

            El Futuro del Desarrollo

            <br />

            es{" "}

            <span>
              Inteligente
            </span>

          </motion.h1>


          <motion.p
            className="index-hero-description"
            initial={{
              opacity: 0,
              y: 22
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.42,
              duration: 0.7
            }}
          >

            Piensa, crea y desarrolla junto
            a una IA que mantiene el contexto
            de tus proyectos.

          </motion.p>


         
<motion.div
  className="index-hero-actions"
  initial={{
    opacity: 0,
    y: 20
  }}
  animate={{
    opacity: 1,
    y: 0
  }}
  transition={{
    delay: 0.58,
    duration: 0.7
  }}
>

  {/* =========================================
      BOTÓN: EMPIEZA AHORA
  ========================================= */}

  <motion.button
    type="button"
    className="index-primary-button"
    onClick={() =>
      navigate("/login")
    }
    whileHover={{
      y: -4,
      scale: 1.025
    }}
    whileTap={{
      scale: 0.97
    }}
  >

    Empieza ahora

    <ArrowRight size={17} />

  </motion.button>


  {/* =========================================
      BOTÓN: SABER MÁS
  ========================================= */}

  <motion.button
    type="button"
    className="index-secondary-button"
    onClick={() =>
      scrollTo(featuresRef)
    }
    whileHover={{
      y: -3
    }}
    whileTap={{
      scale: 0.97
    }}
  >

    Saber más

  </motion.button>


  {/* =========================================
      BOTÓN: DESCARGAR SYNTAXIA (PWA)
  ========================================= */}

  <InstallPWAButton />

</motion.div>

</motion.div>


{/* =========================================
    BOTÓN: EXPLORA SYNTAXIA
========================================= */}

<motion.button
  type="button"
  className="index-scroll-cue"
  onClick={() =>
    scrollTo(featuresRef)
  }
  initial={{
    opacity: 0
  }}
  animate={{
    opacity: 1
  }}
  transition={{
    delay: 1.2,
    duration: 0.8
  }}
>

  <span>
    Explora SyntaxIA
  </span>


  <motion.div
    animate={{
      y: [0, 6, 0]
    }}
    transition={{
      duration: 1.5,
      repeat: Infinity
    }}
  >

    <ChevronDown size={20} />

  </motion.div>

</motion.button>


{/* =========================================
    EFECTO VISUAL INFERIOR
========================================= */}

<div
  className="hero-bottom-glow"
  aria-hidden="true"
/>

</section>


      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section
        ref={featuresRef}
        className="
          index-section
          features-section
        "
      >

        <motion.div
          className="index-section-heading"
          initial={{
            opacity: 0,
            y: 35,
            filter: "blur(5px)"
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          }}
          viewport={{
            once: false,
            amount: 0.35
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1]
          }}
        >

          <div className="index-section-label">

            <Sparkles size={14} />

            Potencia tu trabajo

          </div>


          <h2>

            Todo lo que necesitas para{" "}

            <span>
              construir
            </span>

          </h2>


          <p>
            Herramientas conectadas en un
            mismo espacio para transformar
            ideas en proyectos.
          </p>

        </motion.div>


        <motion.div
          className="index-features-grid"
          variants={sectionContainer}
          initial="hidden"
          whileInView="visible"
          viewport={repeatViewport}
        >

          {features.map(
            (
              feature,
              index
            ) => {

              const Icon =
                feature.icon;


              return (

                <motion.article
                  className="index-feature-card"
                  key={feature.title}
                  variants={revealItem}
                  whileHover={{
                    y: -8
                  }}
                >

                  <span className="feature-number">
                    0{index + 1}
                  </span>


                  <div className="feature-icon-box">

                    <Icon
                      size={27}
                      strokeWidth={1.7}
                    />

                  </div>


                  <h3>
                    {feature.title}
                  </h3>


                  <p>
                    {feature.description}
                  </p>


                  <div
                    className="card-hover-light"
                    aria-hidden="true"
                  />

                </motion.article>

              );

            }
          )}

        </motion.div>

      </section>


      {/* =====================================================
          DEMO
      ===================================================== */}

      <section
        ref={demoRef}
        className="
          index-section
          index-demo-section
        "
      >

        <div className="index-demo-layout">

          <motion.div
            className="index-demo-copy"
            initial={{
              opacity: 0,
              x: -55,
              filter: "blur(6px)"
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              filter: "blur(0px)"
            }}
            viewport={{
              once: false,
              amount: 0.3
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }}
          >

            <div className="index-section-label">

              <BrainCircuit size={15} />

              Diseñada para crear

            </div>


            <h2>

              Una IA diseñada para{" "}

              <span>
                desarrolladores
              </span>

            </h2>


            <p>
              SyntaxIA combina conversación,
              contexto, proyectos y archivos
              dentro de un entorno pensado
              para trabajar de forma continua.
            </p>


            <div className="developer-benefits">

              {developerBenefits.map(
                (
                  benefit,
                  index
                ) => (

                  <motion.div
                    key={benefit}
                    initial={{
                      opacity: 0,
                      x: -22
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0
                    }}
                    viewport={{
                      once: false,
                      amount: 0.5
                    }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.055,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  >

                    <span>
                      <Check size={13} />
                    </span>

                    {benefit}

                  </motion.div>

                )
              )}

            </div>


            <motion.button
              type="button"
              className="index-outline-button"
              onClick={() =>
                navigate("/login")
              }
              whileHover={{
                x: 5
              }}
              whileTap={{
                scale: 0.97
              }}
            >

              Probar SyntaxIA

              <ArrowRight size={16} />

            </motion.button>

          </motion.div>


          {/* =================================================
              MOCKUP
          ================================================= */}

          <motion.div
            className="syntaxia-demo-shell"
            initial={{
              opacity: 0,
              x: 65,
              scale: 0.94,
              filter: "blur(8px)"
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              scale: 1,
              filter: "blur(0px)"
            }}
            viewport={{
              once: false,
              amount: 0.22
            }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1]
            }}
          >

            <div className="demo-window-bar">

              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>


              <div className="demo-window-title">
                SyntaxIA
              </div>

            </div>


            <div className="demo-app">

              <aside className="demo-sidebar">

                <div className="demo-logo">

                  <Code2 size={18} />

                  SyntaxIA

                </div>


                <div className="demo-new-chat">

                  <MessageSquare size={14} />

                  Nuevo chat

                </div>


                <div className="demo-nav-item active">

                  <Sparkles size={14} />

                  Inicio

                </div>


                <div className="demo-nav-item">

                  <FolderKanban size={14} />

                  Proyectos

                </div>


                <div className="demo-nav-item">

                  <History size={14} />

                  Historial

                </div>


                <div className="demo-sidebar-label">
                  Proyectos
                </div>


                <div className="demo-project">
                  API REST
                </div>


                <div className="demo-project">
                  Tienda en línea
                </div>

              </aside>


              <div className="demo-chat">

                <div className="demo-chat-top">

                  <span>
                    Nuevo chat
                  </span>

                  <span className="demo-online">
                    ● Online
                  </span>

                </div>


                <div className="demo-messages">

                  <motion.div
                    className="
                      demo-message
                      demo-message-user
                    "
                    initial={{
                      opacity: 0,
                      y: 18,
                      scale: 0.98
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      scale: 1
                    }}
                    viewport={{
                      once: false,
                      amount: 0.5
                    }}
                    transition={{
                      delay: 0.15,
                      duration: 0.5
                    }}
                  >

                    Crea una API para gestionar
                    usuarios usando Node.js y
                    Express.

                  </motion.div>


                  <motion.div
                    className="
                      demo-message
                      demo-message-ai
                    "
                    initial={{
                      opacity: 0,
                      y: 20,
                      scale: 0.98
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      scale: 1
                    }}
                    viewport={{
                      once: false,
                      amount: 0.4
                    }}
                    transition={{
                      delay: 0.35,
                      duration: 0.6
                    }}
                  >

                    <div className="demo-ai-label">

                      <BrainCircuit size={14} />

                      SyntaxIA

                    </div>


                    <p>
                      Claro. Empezaremos con una
                      estructura simple y escalable:
                    </p>


                    <motion.div
                      className="demo-code"
                      initial={{
                        opacity: 0,
                        y: 10
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0
                      }}
                      viewport={{
                        once: false,
                        amount: 0.4
                      }}
                      transition={{
                        delay: 0.55,
                        duration: 0.5
                      }}
                    >

                      <span className="code-purple">
                        const
                      </span>

                      {" express = "}

                      <span className="code-blue">
                        require
                      </span>

                      ("express");

                      <br />
                      <br />


                      <span className="code-purple">
                        const
                      </span>

                      {" app = express();"}

                      <br />
                      <br />


                      app.get(

                      <span className="code-green">
                        "/api/users"
                      </span>

                      , (req, res) =&gt; {"{"}

                      <br />


                      &nbsp;&nbsp;res.json(

                      {"{"}

                      <span className="code-blue">
                        success
                      </span>

                      : true

                      {"}"}

                      );

                      <br />


                      {"});"}

                    </motion.div>

                  </motion.div>

                </div>


                <div className="demo-input">

                  Escribe tu mensaje...

                  <span>
                    <ArrowRight size={14} />
                  </span>

                </div>

              </div>

            </div>


            <div
              className="demo-shell-glow"
              aria-hidden="true"
            />

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          WORKFLOW
      ===================================================== */}

      <section
        className="
          index-section
          workflow-section
        "
      >

        <motion.div
          className="index-section-heading"
          initial={{
            opacity: 0,
            y: 35,
            filter: "blur(5px)"
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          }}
          viewport={{
            once: false,
            amount: 0.35
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1]
          }}
        >

          <div className="index-section-label">

            <Rocket size={14} />

            Flujo simple

          </div>


          <h2>

            De una idea a{" "}

            <span>
              un proyecto
            </span>

          </h2>


          <p>
            Un proceso continuo para pensar,
            crear, revisar y seguir avanzando.
          </p>

        </motion.div>


        <div className="workflow-track">

          <motion.div
            className="workflow-line"
            initial={{
              scaleX: 0,
              opacity: 0
            }}
            whileInView={{
              scaleX: 1,
              opacity: 1
            }}
            viewport={{
              once: false,
              amount: 0.5
            }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1]
            }}
          />


          <motion.div
            className="workflow-grid"
            variants={sectionContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: false,
              amount: 0.2
            }}
          >

            {workflowSteps.map(
              (step) => {

                const Icon =
                  step.icon;


                return (

                  <motion.article
                    className="workflow-card"
                    key={step.number}
                    variants={revealItem}
                  >

                    <div className="workflow-number">
                      {step.number}
                    </div>


                    <div className="workflow-icon">
                      <Icon size={22} />
                    </div>


                    <h3>
                      {step.title}
                    </h3>


                    <p>
                      {step.description}
                    </p>

                  </motion.article>

                );

              }
            )}

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          HERRAMIENTAS
      ===================================================== */}

      <section
        className="
          index-section
          tools-section
        "
      >

        <motion.div
          className="index-section-heading"
          initial={{
            opacity: 0,
            y: 35,
            filter: "blur(5px)"
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          }}
          viewport={{
            once: false,
            amount: 0.35
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1]
          }}
        >

          <div className="index-section-label">

            <Layers3 size={14} />

            Un solo espacio

          </div>


          <h2>

            Potencia tus ideas con{" "}

            <span>
              múltiples herramientas
            </span>

          </h2>

        </motion.div>


        <motion.div
          className="tools-grid"
          variants={sectionContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: false,
            amount: 0.15
          }}
        >

          {tools.map(
            (tool) => {

              const Icon =
                tool.icon;


              return (

                <motion.article
                  className="tool-card"
                  key={tool.title}
                  variants={revealItem}
                  whileHover={{
                    y: -5
                  }}
                >

                  <div className="tool-icon">

                    <Icon
                      size={22}
                      strokeWidth={1.7}
                    />

                  </div>


                  <div>

                    <h3>
                      {tool.title}
                    </h3>

                    <p>
                      {tool.description}
                    </p>

                  </div>

                </motion.article>

              );

            }
          )}

        </motion.div>

      </section>


      {/* =====================================================
          CTA FINAL
      ===================================================== */}

      <section className="final-cta-section">

        <div
          className="final-grid"
          aria-hidden="true"
        />


        <motion.div
          className="final-cta-content"
          initial={{
            opacity: 0,
            y: 45,
            scale: 0.97,
            filter: "blur(5px)"
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)"
          }}
          viewport={{
            once: false,
            amount: 0.35
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
          }}
        >

          <div className="final-cta-icon">
            <Sparkles size={21} />
          </div>


          <h2>
            ¿Listo para construir
            algo increíble?
          </h2>


          <p>
            Empieza a trabajar con SyntaxIA
            y convierte tus ideas en proyectos.
          </p>


          <motion.button
            type="button"
            className="final-cta-button"
            onClick={() =>
              navigate("/login")
            }
            animate={{
              boxShadow: [
                "0 0 25px rgba(0, 170, 255, 0.20)",
                "0 0 55px rgba(0, 170, 255, 0.38)",
                "0 0 25px rgba(0, 170, 255, 0.20)"
              ]
            }}
            transition={{
              duration: 2.6,
              repeat: Infinity
            }}
            whileHover={{
              scale: 1.04,
              y: -3
            }}
            whileTap={{
              scale: 0.97
            }}
          >

            Comenzar con SyntaxIA

            <ArrowRight size={17} />

          </motion.button>

        </motion.div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="index-footer">

        <div className="footer-brand">

          <div className="index-logo footer-logo">

            <Code2 size={22} />


            <span>
              Syntax<span>IA</span>
            </span>

          </div>


          <p>
            Inteligencia para construir.
          </p>

        </div>


        <div className="footer-links">

          <button
            type="button"
            onClick={() =>
              scrollTo(featuresRef)
            }
          >
            Funciones
          </button>


          <button
            type="button"
            onClick={() =>
              scrollTo(demoRef)
            }
          >
            Producto
          </button>


          <button
            type="button"
            onClick={() =>
              navigate("/login")
            }
          >
            Acceder
          </button>

        </div>


        <p className="footer-copy">
          © 2026 SyntaxIA
        </p>

      </footer>

    </div>

  );

};


export default Index;
