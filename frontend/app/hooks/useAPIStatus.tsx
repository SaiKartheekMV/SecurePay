/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { getBackendHealth } from "../lib/api";

export function useAPIStatusCheck() {
  const [status, setStatus] = useState<"connected" | "error" | "checking">("checking");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        setStatus("checking");
        const response = await getBackendHealth();
        if (response.status === 200) {
          setStatus("connected");
          setError(null);
        }
      } catch (err: any) {
        setStatus("error");
        setError(
          err?.response?.data?.detail ||
            err.message ||
            "Unable to connect to backend service",
        );
      }
    };

    checkConnection();
    const interval = setInterval(checkConnection, 30000);
    return () => clearInterval(interval);
  }, []);

  return { status, error };
}

export function APIStatusIndicator() {
  const { status, error } = useAPIStatusCheck();
  const [tooltipVisible, setTooltipVisible] = useState(false);

  const baseWrap: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: "11px",
    letterSpacing: "0.08em",
    position: "relative",
  };

  const dot: React.CSSProperties = {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    flexShrink: 0,
    display: "inline-block",
  };

  // ── Checking ──────────────────────────────────────────────────────────────
  if (status === "checking") {
    return (
      <>
        <style>{`
          @keyframes api-pulse { 0%,100%{opacity:1} 50%{opacity:0.25} }
          .api-dot-checking { animation: api-pulse 1.2s ease-in-out infinite; }
        `}</style>
        <div style={baseWrap}>
          <span
            className="api-dot-checking"
            style={{ ...dot, background: "#fbbf24", boxShadow: "0 0 6px rgba(251,191,36,0.50)" }}
          />
          <span style={{ color: "rgba(255,255,255,0.40)", textTransform: "uppercase" }}>
            Checking...
          </span>
        </div>
      </>
    );
  }

  // ── Error / Offline ───────────────────────────────────────────────────────
  if (status === "error") {
    return (
      <>
        <style>{`
          @keyframes api-flicker { 0%,94%,100%{opacity:1} 95%{opacity:0.3} 97%{opacity:1} 99%{opacity:0.5} }
          .api-dot-error { animation: api-flicker 3s linear infinite; }
        `}</style>
        <div
          style={{ ...baseWrap, cursor: error ? "default" : undefined }}
          onMouseEnter={() => setTooltipVisible(true)}
          onMouseLeave={() => setTooltipVisible(false)}
        >
          <span
            className="api-dot-error"
            style={{ ...dot, background: "#ff2d78", boxShadow: "0 0 8px rgba(255,45,120,0.60)" }}
          />
          <span style={{ color: "rgba(255,45,120,0.80)", textTransform: "uppercase" }}>
            Offline
          </span>

          {/* Tooltip */}
          {error && tooltipVisible && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 8px)",
                left: 0,
                zIndex: 50,
                background: "#0d0d14",
                border: "1px solid rgba(255,45,120,0.25)",
                borderLeft: "2px solid #ff2d78",
                padding: "8px 12px",
                borderRadius: "2px",
                whiteSpace: "nowrap",
                maxWidth: "280px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.60)",
              }}
            >
              <p style={{
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: "rgba(255,45,120,0.60)",
                textTransform: "uppercase",
                marginBottom: "4px",
              }}>
                CONNECTION ERROR
              </p>
              <p style={{
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "10px",
                letterSpacing: "0.05em",
                color: "rgba(255,255,255,0.50)",
                whiteSpace: "normal",
                lineHeight: 1.6,
              }}>
                {error}
              </p>
            </div>
          )}
        </div>
      </>
    );
  }

  // ── Connected ─────────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        @keyframes api-glow { 0%,100%{box-shadow:0 0 6px rgba(0,255,136,0.40)} 50%{box-shadow:0 0 12px rgba(0,255,136,0.80)} }
        .api-dot-ok { animation: api-glow 2s ease-in-out infinite; }
      `}</style>
      <div style={baseWrap}>
        <span
          className="api-dot-ok"
          style={{ ...dot, background: "#00ff88", boxShadow: "0 0 6px rgba(0,255,136,0.50)" }}
        />
        <span style={{ color: "rgba(0,255,136,0.75)", textTransform: "uppercase" }}>
          Connected
        </span>
      </div>
    </>
  );
}