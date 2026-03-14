"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { APP_CONFIG } from "../config";
import { APIStatusIndicator } from "../hooks/useAPIStatus";

const links = [
  { href: "/dashboard",    label: "Dashboard",    code: "01" },
  { href: "/transactions", label: "Transactions", code: "02" },
  { href: "/alerts",       label: "Alerts",       code: "03" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 20,
      width: "100%",
      background: "rgba(10,10,15,0.95)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(0,255,242,0.08)",
      paddingLeft: 24,
      paddingRight: 24,
    }}>

      {/* Top animated scan line */}
      <div className="cp-topbar" />

      <div style={{
        margin: "0 auto",
        display: "flex",
        width: "100%",
        maxWidth: 1280,
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
      }}>

        {/* ── Brand ── */}
        <Link href="/" style={{ display: "flex", flexDirection: "column", gap: 3, padding: "12px 0", flexShrink: 0, textDecoration: "none" }}>
          <div style={{
            clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)",
            background: "rgba(0,255,242,0.06)",
            border: "1px solid rgba(0,255,242,0.15)",
            padding: "3px 16px 3px 12px",
          }}>
            <span className="cp-orb" style={{
              fontSize: 14,
              fontWeight: 900,
              letterSpacing: "0.2em",
              color: "#67e8f9",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}>
              {APP_CONFIG.APP_NAME}
            </span>
          </div>
          <p className="cp-mono" style={{
            fontSize: 9,
            letterSpacing: "0.25em",
            color: "rgba(0,255,242,0.30)",
            textTransform: "uppercase",
            paddingLeft: 4,
            whiteSpace: "nowrap",
          }}>
            ⬡ Financial Threat Intelligence Engine
          </p>
        </Link>

        {/* ── Nav + Status ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 24, minWidth: 0 }}>

          {/* Links — hidden on mobile */}
          <div className="navbar-links">
            {links.map((link) => {
              const isActive  = pathname?.startsWith(link.href);
              const isHovered = hoveredLink === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.href)}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={{
                    position: "relative",
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: isActive
                      ? "var(--cyan)"
                      : isHovered
                        ? "rgba(0,255,242,0.80)"
                        : "rgba(255,255,255,0.35)",
                    padding: "20px 4px",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    whiteSpace: "nowrap",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                  }}
                >
                  {/* Code number */}
                  <span style={{
                    fontSize: 9,
                    letterSpacing: "0.1em",
                    color: isActive ? "rgba(0,255,242,0.50)" : "rgba(0,255,242,0.28)",
                  }}>
                    {link.code}
                  </span>

                  {link.label}

                  {/* Active underline */}
                  {isActive && (
                    <span style={{
                      position: "absolute",
                      bottom: -1,
                      left: 0,
                      right: 0,
                      height: 1,
                      background: "linear-gradient(90deg, transparent, var(--cyan), transparent)",
                    }} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Divider */}
          <div className="navbar-divider" />

          {/* API Status */}
          <div style={{ flexShrink: 0 }}>
            <APIStatusIndicator />
          </div>
        </div>
      </div>

      {/* Bottom grid line */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 1,
        opacity: 0.4,
        backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(0,255,242,0.15) 40px)",
      }} />
    </nav>
  );
}