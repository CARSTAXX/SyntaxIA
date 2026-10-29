import React from "react";
import { NavLink } from "react-router-dom";

import {
  House,
  LayoutDashboard,
  Rocket,
  Orbit,
  Accessibility
} from "lucide-react";

import "./MobileBottomNav.css";

const navigationItems = [
  {
    label: "Inicio",
    path: "/",
    icon: House,
    end: true
  },
  {
    label: "Panel",
    path: "/dashboard",
    icon: LayoutDashboard
  },
  {
    label: "NASA",
    path: "/nasa",
    icon: Rocket,
    end: true
  },
  {
    label: "Solar",
    path: "/nasa/solar-system",
    icon: Orbit
  },
  {
    label: "Atlas",
    path: "/atlas-humano",
    icon: Accessibility
  }
];

function MobileBottomNav() {
  return (
    <nav
      className="syntaxia-mobile-bottom-nav"
      aria-label="Navegación principal de SyntaxIA"
    >
      {navigationItems.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `syntaxia-mobile-bottom-nav__item ${
                isActive ? "is-active" : ""
              }`
            }
          >
            <Icon size={20} strokeWidth={2} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

export default MobileBottomNav;