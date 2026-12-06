import { BACKEND_URL } from "../config/backend";
import React, { useEffect, useState } from "react";

import "../styles/Memberships.css";


const plans = [
  {
    code: "FREE",
    name: "SyntaxIA Free",
    price: "$0 MXN",
    description: "Para empezar a usar SyntaxIA.",
    features: [
      "50 mensajes mensuales",
      "5 cargas mensuales",
      "5 imágenes mensuales",
      "Memoria básica"
    ]
  },
  {
    code: "BASIC_100",
    name: "SyntaxIA Plus",
    price: "$100 MXN",
    description: "Más potencia para usuarios frecuentes.",
    features: [
      "Modelo principal",
      "1000 mensajes mensuales",
      "100 cargas mensuales",
      "100 imágenes mensuales",
      "Memoria prolongada",
      "Voz ampliada próximamente"
    ]
  },
  {
    code: "PRO_350",
    name: "SyntaxIA Pro",
    price: "$350 MXN",
    description:
      "Para desarrollo, investigación y productividad.",
    features: [
      "Modelos avanzados",
      "5000 mensajes mensuales",
      "500 cargas mensuales",
      "500 imágenes mensuales",
      "Memoria ampliada",
      "Codex",
      "Investigación profunda",
      "Proyectos y GPTs personalizados"
    ],
    highlighted: true
  },
  {
    code: "ULTRA_1000",
    name: "SyntaxIA Ultra",
    price: "$1000 MXN",
    description: "Acceso máximo a SyntaxIA.",
    features: [
      "Uso máximo de SyntaxIA",
      "Chat prácticamente ilimitado",
      "Imágenes ilimitadas y rápidas",
      "Codex completo",
      "Investigación profunda máxima",
      "Memoria y contexto máximos",
      "Acceso prioritario"
    ]
  }
];


const Memberships = ({
  userId,
  isSidebarOpen
}) => {

  const [
    currentPlan,
    setCurrentPlan
  ] = useState(null);

  const [
    loadingPlan,
    setLoadingPlan
  ] = useState(true);

  const [
    loadingCheckout,
    setLoadingCheckout
  ] = useState(null);


  // ==========================================================
  // OBTENER PLAN ACTUAL
  // ==========================================================

  useEffect(() => {

    const getUserPlan = async () => {

      try {

        const response = await fetch(
          `${BACKEND_URL}/api/user-plan/${userId}`
        );

        const data =
          await response.json();


        if (
          data.success &&
          data.plan
        ) {

          setCurrentPlan(
            data.plan.code
          );

        }

      } catch (error) {

        console.error(
          "Error obteniendo plan:",
          error
        );

      } finally {

        setLoadingPlan(false);

      }

    };


    if (userId) {

      getUserPlan();

    } else {

      setLoadingPlan(false);

    }

  }, [userId]);


  // ==========================================================
  // SUSCRIPCIÓN
  // ==========================================================

  const handleSubscribe = async (
    planCode
  ) => {

    if (planCode === "FREE") {
      return;
    }


    try {

      setLoadingCheckout(
        planCode
      );


      const response = await fetch(
        `${BACKEND_URL}/api/create-checkout-session`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({
            userId,
            planCode
          })
        }
      );


      const data =
        await response.json();


      if (
        data.success &&
        data.url
      ) {

        window.location.href =
          data.url;

      } else {

        alert(
          data.message ||
          "No se pudo iniciar el pago."
        );

      }

    } catch (error) {

      console.error(
        "Error creando checkout:",
        error
      );

      alert(
        "Error al conectar con Stripe."
      );

    } finally {

      setLoadingCheckout(null);

    }

  };


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <section
      className={`memberships-page ${
        isSidebarOpen
          ? "sidebar-open"
          : "sidebar-closed"
      }`}
    >

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="memberships-header">

        <span className="memberships-pill">
          Membresías SyntaxIA
        </span>


        <h1>
          Elige el plan ideal para ti
        </h1>


        <p>
          Desbloquea más mensajes, memoria,
          herramientas avanzadas y funciones
          premium.
        </p>

      </div>


      {/* =====================================================
          PLANES
      ===================================================== */}

      <div className="memberships-grid">

        {plans.map((plan) => {

          const isCurrent =
            currentPlan === plan.code;


          return (

            <div
              key={plan.code}
              className={`membership-plan-wrapper ${
                plan.highlighted
                  ? "recommended"
                  : ""
              }`}
            >

              {/* =============================================
                  ETIQUETA RECOMENDADO
              ============================================= */}

              <div className="membership-badge-space">

                {plan.highlighted && (

                  <div className="popular-badge">
                    Más recomendado
                  </div>

                )}

              </div>


              {/* =============================================
                  TARJETA
              ============================================= */}

              <article
                className={`membership-card ${
                  plan.highlighted
                    ? "highlighted"
                    : ""
                }`}
              >

                <h2>
                  {plan.name}
                </h2>


                <p className="plan-description">
                  {plan.description}
                </p>


                <div className="plan-price">
                  {plan.price}
                </div>


                <ul>

                  {plan.features.map(
                    (feature) => (

                      <li key={feature}>
                        ✓ {feature}
                      </li>

                    )
                  )}

                </ul>


                <button
                  type="button"
                  className={`membership-btn ${
                    isCurrent
                      ? "current"
                      : ""
                  }`}
                  disabled={
                    isCurrent ||
                    loadingCheckout ===
                      plan.code ||
                    loadingPlan
                  }
                  onClick={() =>
                    handleSubscribe(
                      plan.code
                    )
                  }
                >

                  {loadingPlan
                    ? "Cargando..."
                    : isCurrent
                      ? "Plan actual"
                      : loadingCheckout ===
                          plan.code
                        ? "Redirigiendo..."
                        : plan.code === "FREE"
                          ? "Incluido"
                          : "Suscribirme"}

                </button>

              </article>

            </div>

          );

        })}

      </div>

    </section>

  );

};


export default Memberships;