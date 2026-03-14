import { useState } from "react";

import type { DashboardStats as DashboardStatsType } from "../types";

/* ── Per-color theme map ── */
const colorThemes: Record<string, { border: string; borderHover: string; value: string; bar: string }> = {
  cyan:    { border: "rgba(6,182,212,0.40)",   borderHover: "rgba(34,211,238,0.70)",  value: "#67e8f9", bar: "#06b6d4" },
  rose:    { border: "rgba(244,63,94,0.40)",   borderHover: "rgba(251,113,133,0.70)", value: "#fb7185", bar: "#f43f5e" },
  rose2:   { border: "rgba(225,29,72,0.40)",   borderHover: "rgba(244,63,94,0.70)",   value: "#fda4af", bar: "#e11d48" },
  amber:   { border: "rgba(245,158,11,0.40)",  borderHover: "rgba(251,191,36,0.70)",  value: "#fbbf24", bar: "#f59e0b" },
  orange:  { border: "rgba(249,115,22,0.40)",  borderHover: "rgba(251,146,60,0.70)",  value: "#fb923c", bar: "#f97316" },
  violet:  { border: "rgba(139,92,246,0.40)",  borderHover: "rgba(167,139,250,0.70)", value: "#c4b5fd", bar: "#8b5cf6" },
  emerald: { border: "rgba(16,185,129,0.40)",  borderHover: "rgba(52,211,153,0.70)",  value: "#34d399", bar: "#10b981" },
  sky:     { border: "rgba(14,165,233,0.40)",  borderHover: "rgba(56,189,248,0.70)",  value: "#7dd3fc", bar: "#0ea5e9" },
  indigo:  { border: "rgba(99,102,241,0.40)",  borderHover: "rgba(129,140,248,0.70)", value: "#a5b4fc", bar: "#6366f1" },
};

export default function DashboardStats({ stats }: { stats: DashboardStatsType }) {
  const cards = [
    { label: "Transactions Today", value: stats.total_transactions_today,                                                                          sub: "VOLUME",    colorKey: "cyan",    barWidth: "60%" },
    { label: "Fraud Detected",     value: stats.fraud_detected_today,                                                                              sub: "THREATS",   colorKey: "rose",    barWidth: `${Math.min(stats.fraud_detected_today, 100)}%` },
    { label: "Fraud Rate",         value: `${(stats.fraud_rate_today * 100).toFixed(2)}%`,                                                         sub: "RATIO",     colorKey: "amber",   barWidth: `${Math.min(stats.fraud_rate_today * 100 * 10, 100)}%` },
    { label: "Open Alerts",        value: stats.total_alerts_open,                                                                                 sub: "QUEUE",     colorKey: "orange",  barWidth: `${Math.min(stats.total_alerts_open * 5, 100)}%` },
    { label: "Critical Alerts",    value: stats.critical_alerts,                                                                                   sub: "PRIORITY-1",colorKey: "rose2",   barWidth: `${Math.min(stats.critical_alerts * 10, 100)}%` },
    { label: "Avg Risk Score",     value: stats.avg_risk_score.toFixed(2),                                                                         sub: "INDEX",     colorKey: "violet",  barWidth: `${Math.min(stats.avg_risk_score, 100)}%` },
    { label: "Amount At Risk",     value: `$${stats.total_amount_at_risk.toLocaleString("en-US", { maximumFractionDigits: 2 })}`,                  sub: "EXPOSURE",  colorKey: "emerald", barWidth: "70%" },
    { label: "Model AUC-ROC",      value: stats.model_auc_roc.toFixed(3),                                                                          sub: "ACCURACY",  colorKey: "sky",     barWidth: `${stats.model_auc_roc * 100}%` },
    { label: "Model F1 Score",     value: stats.model_f1_score.toFixed(3),                                                                         sub: "PRECISION", colorKey: "indigo",  barWidth: `${stats.model_f1_score * 100}%` },
  ];

  return (
    <div style={{ display: "grid", width: "100%", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
      {cards.map((card) => {
        const theme = colorThemes[card.colorKey];
        return (
          <StatCard key={card.label} card={card} theme={theme} />
        );
      })}
    </div>
  );
}

/* ── Extracted card so we can use useState for hover ── */
function StatCard({
  card,
  theme,
}: {
  card: { label: string; value: string | number; sub: string; barWidth: string };
  theme: { border: string; borderHover: string; value: string; bar: string };
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#0a0a0f",
        border: `1px solid ${hovered ? theme.borderHover : theme.border}`,
        borderRadius: 4,
        padding: "20px",
        transition: "transform 0.3s ease, border-color 0.3s ease",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        minWidth: 0,
      }}
    >
      {/* Scanline texture */}
      <div style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 23px, rgba(0,255,242,0.022) 24px)",
        borderRadius: "inherit",
      }} />

      {/* Corner brackets */}
      {[
        { top: 0,    left: 0,     borderWidth: "1px 0 0 1px" },
        { top: 0,    right: 0,    borderWidth: "1px 1px 0 0" },
        { bottom: 0, left: 0,     borderWidth: "0 0 1px 1px" },
        { bottom: 0, right: 0,    borderWidth: "0 1px 1px 0" },
      ].map((pos, i) => (
        <span key={i} style={{ position: "absolute", width: 10, height: 10, borderColor: "rgba(0,255,242,0.35)", borderStyle: "solid", ...pos }} />
      ))}

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", flex: 1 }}>

        {/* Sub-label */}
        <p className="cp-mono" style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.35em", color: "rgba(255,255,255,0.25)", marginBottom: 4 }}>
          {`// ${card.sub}`}
        </p>

        {/* Label */}
        <p className="cp-mono" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.15em", lineHeight: 1.3, color: "rgba(255,255,255,0.50)" }}>
          {card.label}
        </p>

        {/* Value */}
        <p className="cp-orb" style={{ fontSize: "1.5rem", fontWeight: 900, lineHeight: 1, letterSpacing: "0.06em", color: theme.value, marginTop: 10 }}>
          {card.value}
        </p>

        {/* Progress bar */}
        <div style={{ marginTop: 12, height: 2, width: "100%", background: "rgba(255,255,255,0.05)", overflow: "hidden", borderRadius: 1, flexShrink: 0 }}>
          <div style={{
            height: "100%",
            width: card.barWidth,
            background: theme.bar,
            opacity: hovered ? 1 : 0.7,
            borderRadius: 1,
            transition: "width 0.7s ease, opacity 0.3s ease",
          }} />
        </div>
      </div>
    </div>
  );
}