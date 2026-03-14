"use client";

import useSWR from "swr";

import AlertTable from "../components/AlertTable";
import DashboardStats from "../components/DashboardStats";
import FraudTrendChart from "../components/FraudTrendChart";
import RiskDistributionChart from "../components/RiskDistributionChart";
import RiskFactorsList from "../components/RiskFactorsList";
import { APP_CONFIG } from "../config";
import { getAlerts, getDashboard } from "../lib/api";
import type { AlertRecord } from "../types";

export default function DashboardPage() {
  const {
    data: dashboard,
    error: dashboardError,
    isLoading,
  } = useSWR("/analytics/dashboard", () => getDashboard().then((r) => r.data), {
    refreshInterval: APP_CONFIG.DASHBOARD_POLL_INTERVAL,
    revalidateOnFocus: false,
  });

  const { data: alerts = [], mutate: refreshAlerts } = useSWR(
    "/alerts/dashboard",
    () => getAlerts().then((r) => r.data),
    {
      refreshInterval: APP_CONFIG.ALERTS_POLL_INTERVAL,
      revalidateOnFocus: false,
    },
  );

  // ── Error state ──────────────────────────────────────────────────────────
  if (dashboardError) {
    return (
      <>
        <style>{sharedStyles}</style>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            border: "1px solid rgba(255,45,120,0.30)",
            background: "#0a0a0f",
            padding: "24px",
            borderRadius: "4px",
          }}
        >
          <span style={corner("top","left","rose")} />
          <span style={corner("top","right","rose")} />
          <span style={corner("bottom","left","rose")} />
          <span style={corner("bottom","right","rose")} />

          <p style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:"0.3em", color:"rgba(255,45,120,0.50)", textTransform:"uppercase", marginBottom:"8px" }}>
            ✕ UPLINK FAILURE
          </p>
          <h3 style={{ fontFamily:"'Orbitron',monospace", fontSize:"14px", fontWeight:700, letterSpacing:"0.15em", color:"#f87171", textTransform:"uppercase", marginBottom:"8px" }}>
            Failed to load dashboard
          </h3>
          <p style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:"11px", letterSpacing:"0.05em", color:"rgba(255,100,130,0.50)" }}>
            Verify backend is running on port 8000 and AI engine is reachable.
          </p>
        </div>
      </>
    );
  }

  // ── Loading state ────────────────────────────────────────────────────────
  if (isLoading || !dashboard) {
    return (
      <>
        <style>{sharedStyles}</style>
        <div
          style={{
            display: "flex",
            minHeight: "60vh",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"16px" }}>
            <div style={{ position:"relative", width:"56px", height:"56px", flexShrink:0 }}>
              <div
                style={{
                  position:"absolute", inset:0,
                  border:"1px solid rgba(0,255,242,0.30)",
                  borderRadius:"2px",
                  animation:"spin 3s linear infinite",
                }}
              />
              <div
                style={{
                  position:"absolute", inset:"8px",
                  border:"1px solid rgba(0,255,242,0.50)",
                  borderRadius:"2px",
                  animation:"spinReverse 2s linear infinite",
                }}
              />
              <div
                style={{
                  position:"absolute", inset:0,
                  display:"flex", alignItems:"center", justifyContent:"center",
                }}
              >
                <span style={{ fontFamily:"'Orbitron',monospace", fontSize:"10px", color:"rgba(0,255,242,0.80)" }}>⧭</span>
              </div>
            </div>
            <div style={{ textAlign:"center" }}>
              <p style={{ fontFamily:"'Orbitron',monospace", fontSize:"11px", letterSpacing:"0.3em", color:"rgba(0,255,242,0.80)", textTransform:"uppercase" }}>
                Initializing
              </p>
              <p style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:"0.2em", color:"rgba(0,255,242,0.35)", textTransform:"uppercase", marginTop:"4px" }}>
                Connecting to live services...
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ── Main dashboard ───────────────────────────────────────────────────────
  return (
    <div style={{ width:"100%", display:"flex", flexDirection:"column", gap:"32px" }}>
      <style>{sharedStyles}</style>

      {/* ── Hero Banner ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
          border: "1px solid rgba(0,255,242,0.15)",
          background: "#0a0a0f",
          padding: "clamp(20px, 4vw, 32px)",
          borderRadius: "4px",
        }}
      >
        {/* Animated top scanline */}
        <div className="dash-topbar" style={{ position:"absolute", top:0, left:0, right:0 }} />

        {/* Corner brackets — thicker on hero */}
        <span style={{ position:"absolute", top:0, left:0, width:"16px", height:"16px", borderTop:"2px solid rgba(0,255,242,0.50)", borderLeft:"2px solid rgba(0,255,242,0.50)", pointerEvents:"none" }} />
        <span style={{ position:"absolute", top:0, right:0, width:"16px", height:"16px", borderTop:"2px solid rgba(0,255,242,0.50)", borderRight:"2px solid rgba(0,255,242,0.50)", pointerEvents:"none" }} />
        <span style={{ position:"absolute", bottom:0, left:0, width:"16px", height:"16px", borderBottom:"2px solid rgba(0,255,242,0.50)", borderLeft:"2px solid rgba(0,255,242,0.50)", pointerEvents:"none" }} />
        <span style={{ position:"absolute", bottom:0, right:0, width:"16px", height:"16px", borderBottom:"2px solid rgba(0,255,242,0.50)", borderRight:"2px solid rgba(0,255,242,0.50)", pointerEvents:"none" }} />

        {/* Grid overlay */}
        <div
          style={{
            pointerEvents: "none",
            position: "absolute",
            inset: 0,
            opacity: 0.03,
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 23px,#00fff2 24px),repeating-linear-gradient(90deg,transparent,transparent 39px,#00fff2 40px)",
          }}
        />

        {/* Large bg glyph */}
        <div
          style={{
            fontFamily: "'Orbitron',monospace",
            pointerEvents: "none",
            position: "absolute",
            right: "32px",
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "8rem",
            fontWeight: 900,
            color: "rgba(0,255,242,0.05)",
            userSelect: "none",
            lineHeight: 1,
          }}
        >
          ⧭
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <p style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:"0.4em", color:"rgba(0,255,242,0.40)", textTransform:"uppercase", marginBottom:"8px" }}>
              {`// REAL-TIME THREAT INTELLIGENCE`}
            </p>
            <h1
              style={{
                fontFamily: "'Orbitron',monospace",
                fontSize: "clamp(1.3rem, 3vw, 1.75rem)",
                fontWeight: 900,
                letterSpacing: "0.1em",
                color: "#67e8f9",
                textTransform: "uppercase",
                lineHeight: 1.2,
                margin: 0,
              }}
            >
              Fraud Detection
              <br />
              <span style={{ color: "rgba(255,255,255,0.60)" }}>Command Dashboard</span>
            </h1>
            <p
              style={{
                fontFamily: "'Share Tech Mono',monospace",
                marginTop: "12px",
                maxWidth: "560px",
                fontSize: "11px",
                lineHeight: 1.8,
                letterSpacing: "0.05em",
                color: "rgba(255,255,255,0.30)",
              }}
            >
              Connected to live backend + AI engine. Every metric, alert, and risk factor
              is loaded from active services in real time.
            </p>
          </div>

          {/* Live status pills */}
          <div style={{ display:"flex", flexDirection:"column", gap:"8px", flexShrink:0 }}>
            <StatusPill label="Backend API" ok />
            <StatusPill label="AI Engine" ok />
            <StatusPill label={`Polling ${APP_CONFIG.DASHBOARD_POLL_INTERVAL / 1000}s`} ok />
          </div>
        </div>
      </section>

      {/* ── Stats Grid ── */}
      <DashboardStats stats={dashboard.stats} />

      {/* ── Charts Row ── */}
      <div className="dash-charts-grid">
        <FraudTrendChart data={dashboard.fraud_trend} />
        <RiskDistributionChart distribution={dashboard.risk_distribution} />
      </div>

      {/* ── Risk Factors + System Health ── */}
      <div className="dash-bottom-grid">
        <RiskFactorsList factors={dashboard.top_risk_factors} />

        {/* System Health panel */}
        <div
          style={{
            position: "relative",
            width: "100%",
            overflow: "hidden",
            border: "1px solid rgba(0,255,242,0.10)",
            background: "#0a0a0f",
            padding: "20px",
            borderRadius: "4px",
            transition: "border-color 0.3s ease",
          }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(0,255,242,0.20)")}
          onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(0,255,242,0.10)")}
        >
          <span style={corner("top","left","cyan")} />
          <span style={corner("top","right","cyan")} />
          <span style={corner("bottom","left","cyan")} />
          <span style={corner("bottom","right","cyan")} />

          <div
            style={{
              pointerEvents: "none",
              position: "absolute",
              inset: 0,
              opacity: 0.025,
              backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 23px,#00fff2 24px)",
            }}
          />

          {/* Header */}
          <div style={{ position:"relative", zIndex:10, marginBottom:"16px" }}>
            <p style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:"0.35em", color:"rgba(0,255,242,0.40)", textTransform:"uppercase", marginBottom:"4px" }}>
              {`// DIAGNOSTICS`}
            </p>
            <h3 style={{ fontFamily:"'Orbitron',monospace", fontSize:"14px", fontWeight:700, letterSpacing:"0.15em", color:"#67e8f9", textTransform:"uppercase", lineHeight:1.2, margin:0 }}>
              System Health
            </h3>
          </div>

          {/* Metrics */}
          <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", gap:"8px" }}>
            <Metric label="Model AUC-ROC"  value={dashboard.stats.model_auc_roc.toFixed(3)}        accentColor="#67e8f9"   />
            <Metric label="Model F1 Score" value={dashboard.stats.model_f1_score.toFixed(3)}       accentColor="#c084fc"  />
            <Metric label="Dashboard Poll" value={`${APP_CONFIG.DASHBOARD_POLL_INTERVAL / 1000}s`} accentColor="#fbbf24"  />
            <Metric label="Alert Poll"     value={`${APP_CONFIG.ALERTS_POLL_INTERVAL / 1000}s`}    accentColor="#fbbf24"  />
            <Metric label="Fraud Detected" value={String(dashboard.stats.fraud_detected_today)}    accentColor="#f87171"  />
            <Metric label="Open Alerts"    value={String(dashboard.stats.total_alerts_open)}       accentColor="#fb923c"  />
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 10,
              marginTop: "16px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(0,255,242,0.20), transparent)",
            }}
          />
          <p
            style={{
              fontFamily: "'Share Tech Mono',monospace",
              marginTop: "8px",
              fontSize: "9px",
              letterSpacing: "0.25em",
              color: "rgba(0,255,242,0.20)",
              textTransform: "uppercase",
              textAlign: "right",
            }}
          >
            SYS:HEALTH-MONITOR &nbsp;<span className="dash-blink">█</span>
          </p>
        </div>
      </div>

      {/* ── Recent Alerts ── */}
      <section style={{ width: "100%" }}>
        <div style={{ marginBottom: "12px" }}>
          <p style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:"0.35em", color:"rgba(0,255,242,0.40)", textTransform:"uppercase", marginBottom:"4px" }}>
            {`// LIVE ALERT QUEUE`}
          </p>
          <h2 style={{ fontFamily:"'Orbitron',monospace", fontSize:"15px", fontWeight:900, letterSpacing:"0.15em", color:"#67e8f9", textTransform:"uppercase", lineHeight:1.2, margin:0 }}>
            Recent Alerts
          </h2>
          <p style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:"10px", letterSpacing:"0.1em", color:"rgba(255,255,255,0.25)", marginTop:"2px" }}>
            Real-time alert stream from backend workflow
          </p>
        </div>
        <AlertTable alerts={alerts as AlertRecord[]} onChange={() => refreshAlerts()} />
      </section>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function Metric({
  label,
  value,
  accentColor = "#67e8f9",
}: {
  label: string;
  value: string;
  accentColor?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        border: "1px solid rgba(0,255,242,0.10)",
        background: "rgba(0,255,242,0.05)",
        padding: "10px 12px",
        borderRadius: "2px",
        minWidth: 0,
      }}
    >
      <span
        style={{
          fontFamily: "'Share Tech Mono',monospace",
          fontSize: "10px",
          letterSpacing: "0.1em",
          color: "rgba(255,255,255,0.35)",
          textTransform: "uppercase",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "'Orbitron',monospace",
          fontSize: "14px",
          fontWeight: 900,
          fontVariantNumeric: "tabular-nums",
          flexShrink: 0,
          color: accentColor,
        }}
      >
        {value}
      </span>
    </div>
  );
}

function StatusPill({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        border: ok ? "1px solid rgba(16,185,129,0.25)" : "1px solid rgba(255,45,120,0.25)",
        background: ok ? "rgba(16,185,129,0.05)" : "rgba(255,45,120,0.05)",
        padding: "6px 12px",
        borderRadius: "2px",
      }}
    >
      <span
        className={ok ? "dash-blink" : ""}
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          flexShrink: 0,
          background: ok ? "#34d399" : "#f87171",
          display: "inline-block",
        }}
      />
      <span
        style={{
          fontFamily: "'Share Tech Mono',monospace",
          fontSize: "10px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          color: ok ? "rgba(52,211,153,0.70)" : "rgba(248,113,113,0.70)",
        }}
      >
        {label}
      </span>
    </div>
  );
}

// ── Shared styles — only keyframes, animations, responsive grids ─────────────
const sharedStyles = `
  @keyframes cp-pulse   { 0%,100%{opacity:1} 50%{opacity:0.25} }
  @keyframes cp-scan    { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
  @keyframes spin        { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes spinReverse { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }

  .dash-blink   { animation: cp-pulse 1.5s ease-in-out infinite; }
  .dash-topbar  {
    height: 1px;
    background: linear-gradient(90deg,transparent,#00fff2,#ff2d78,#00fff2,transparent);
    background-size: 200% 100%;
    animation: cp-scan 4s linear infinite;
  }
  .dash-charts-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  @media (min-width: 1280px) {
    .dash-charts-grid { grid-template-columns: repeat(2, 1fr); }
  }
  .dash-bottom-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  @media (min-width: 1280px) {
    .dash-bottom-grid { grid-template-columns: 1.2fr 0.8fr; }
  }
`;

// ── Corner bracket helper ─────────────────────────────────────────────────────
function corner(
  v: "top" | "bottom",
  h: "left" | "right",
  color: "cyan" | "rose"
): React.CSSProperties {
  const c = color === "cyan" ? "rgba(0,255,242,0.40)" : "rgba(255,45,120,0.40)";
  return {
    position: "absolute",
    [v]: 0,
    [h]: 0,
    width: "12px",
    height: "12px",
    [`border${v.charAt(0).toUpperCase() + v.slice(1)}`]: `1px solid ${c}`,
    [`border${h.charAt(0).toUpperCase() + h.slice(1)}`]: `1px solid ${c}`,
    pointerEvents: "none",
  };
}