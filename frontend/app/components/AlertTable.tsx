"use client";

import { useState } from "react";
import Link from "next/link";

import { type AlertStatusUpdate, updateAlertStatus } from "../lib/api";
import type { AlertRecord } from "../types";

interface Props {
  alerts: AlertRecord[];
  onChange?: () => void;
}

export default function AlertTable({ alerts, onChange }: Props) {
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null);

  const changeStatus = async (id: string, status: AlertStatusUpdate["status"]) => {
    setPendingId(id);
    try {
      await updateAlertStatus(id, { status, actor: "frontend" });
      onChange?.();
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div style={{ overflow: "hidden", background: "#0a0a0f", borderRadius: 4 }}>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", tableLayout: "fixed", minWidth: 640, borderCollapse: "collapse" }}>
          <colgroup>
            <col style={{ width: "35%" }} />
            <col style={{ width: "14%" }} />
            <col style={{ width: "18%" }} />
            <col style={{ width: "16%" }} />
            <col style={{ width: "17%" }} />
          </colgroup>

          {/* ── Head ── */}
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(0,255,242,0.08)", background: "rgba(6,30,30,0.4)" }}>
              {["Intercept Message", "Severity", "Risk Score", "Status", "Action"].map((h, i) => (
                <th
                  key={h}
                  className="cp-orb"
                  style={{
                    padding: "12px 16px",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    color: "rgba(0,255,242,0.50)",
                    textTransform: "uppercase",
                    textAlign: i === 4 ? "right" : "left",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          {/* ── Body ── */}
          <tbody>
            {alerts.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="cp-mono"
                  style={{
                    padding: "40px 24px",
                    textAlign: "center",
                    fontSize: 11,
                    letterSpacing: "0.3em",
                    color: "rgba(0,255,242,0.25)",
                    textTransform: "uppercase",
                  }}
                >
                  <span className="cp-blink">█</span>
                  {" NO ACTIVE THREATS DETECTED "}
                  <span className="cp-blink">█</span>
                </td>
              </tr>
            ) : (
              alerts.map((alert) => (
                <tr
                  key={alert.alert_id}
                  onMouseEnter={() => setHoveredRow(alert.alert_id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{
                    borderBottom: "1px solid rgba(0,255,242,0.05)",
                    background: hoveredRow === alert.alert_id
                      ? "rgba(0,255,242,0.025)"
                      : "transparent",
                    transition: "background 0.15s ease",
                  }}
                >

                  {/* Message */}
                  <td className="cp-mono" style={{ padding: "12px 16px", fontSize: 11, color: "rgba(200,255,255,0.60)", overflow: "hidden" }}>
                    <Link
                      href={`/transactions/${alert.transaction_id}`}
                      title={alert.message}
                      style={{
                        display: "block",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        color: "inherit",
                        textDecoration: "none",
                        transition: "color 0.15s ease",
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#67e8f9")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,255,255,0.60)")}
                    >
                      {alert.message}
                    </Link>
                  </td>

                  {/* Severity */}
                  <td style={{ padding: "12px 16px" }}>
                    <span
                      className="cp-mono"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        padding: "2px 8px",
                        fontSize: 10,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        fontWeight: 700,
                        borderRadius: 2,
                        border: "1px solid",
                        ...severityStyle(alert.severity),
                      }}
                    >
                      <span
                        className={alert.severity === "CRITICAL" ? "cp-blink" : ""}
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          flexShrink: 0,
                          display: "inline-block",
                          background: severityDotColor(alert.severity),
                        }}
                      />
                      {alert.severity}
                    </span>
                  </td>

                  {/* Risk Score */}
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 48, height: 2, background: "rgba(255,255,255,0.05)", borderRadius: 1, overflow: "hidden", flexShrink: 0 }}>
                        <div
                          style={{
                            height: "100%",
                            width: `${Math.min(alert.risk_score, 100)}%`,
                            background: riskBarColor(alert.risk_score),
                            borderRadius: 1,
                            transition: "width 0.7s ease",
                          }}
                        />
                      </div>
                      <span
                        className="cp-mono"
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          fontVariantNumeric: "tabular-nums",
                          color: riskScoreColor(alert.risk_score),
                        }}
                      >
                        {alert.risk_score.toFixed(2)}
                      </span>
                    </div>
                  </td>

                  {/* Status */}
                  <td style={{ padding: "12px 16px" }}>
                    <span
                      className="cp-mono"
                      style={{
                        display: "inline-block",
                        padding: "2px 8px",
                        fontSize: 10,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        borderRadius: 2,
                        border: "1px solid",
                        ...statusStyle(alert.status),
                      }}
                    >
                      {alert.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td style={{ padding: "12px 16px", textAlign: "right" }}>
                    {alert.status === "OPEN" ? (
                      <button
                        disabled={pendingId === alert.alert_id}
                        onClick={() => changeStatus(alert.alert_id, "ACKNOWLEDGED")}
                        className="cp-mono"
                        onMouseEnter={() => setHoveredBtn(alert.alert_id)}
                        onMouseLeave={() => setHoveredBtn(null)}
                        style={{
                          clipPath: "polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%)",
                          fontSize: 10,
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          fontWeight: 700,
                          color: hoveredBtn === alert.alert_id
                            ? "var(--cyan)"
                            : "rgba(0,255,242,0.8)",
                          border: "1px solid",
                          borderColor: hoveredBtn === alert.alert_id
                            ? "rgba(0,255,242,0.6)"
                            : "rgba(0,255,242,0.3)",
                          background: hoveredBtn === alert.alert_id
                            ? "rgba(0,255,242,0.12)"
                            : "rgba(0,255,242,0.05)",
                          padding: "5px 14px",
                          cursor: pendingId === alert.alert_id ? "not-allowed" : "pointer",
                          opacity: pendingId === alert.alert_id ? 0.3 : 1,
                          whiteSpace: "nowrap",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {pendingId === alert.alert_id
                          ? <span className="cp-blink">PROCESSING...</span>
                          : "⬡ ACK"
                        }
                      </button>
                    ) : (
                      <span
                        className="cp-mono"
                        style={{
                          fontSize: 10,
                          letterSpacing: "0.2em",
                          color: "rgba(255,255,255,0.20)",
                          textTransform: "uppercase",
                        }}
                      >
                        CLOSED
                      </span>
                    )}
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Style helpers ── */

function severityStyle(s: string): React.CSSProperties {
  switch (s) {
    case "CRITICAL": return { background: "rgba(255,45,120,0.10)",  color: "#f87171", borderColor: "rgba(255,45,120,0.30)" };
    case "HIGH":     return { background: "rgba(249,115,22,0.10)", color: "#fb923c", borderColor: "rgba(249,115,22,0.30)" };
    case "MEDIUM":   return { background: "rgba(234,179,8,0.10)",  color: "#facc15", borderColor: "rgba(234,179,8,0.30)"  };
    case "LOW":      return { background: "rgba(16,185,129,0.10)", color: "#34d399", borderColor: "rgba(16,185,129,0.30)" };
    default:         return { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.40)", borderColor: "rgba(255,255,255,0.10)" };
  }
}

function severityDotColor(s: string): string {
  switch (s) {
    case "CRITICAL": return "#f87171";
    case "HIGH":     return "#fb923c";
    case "MEDIUM":   return "#facc15";
    case "LOW":      return "#34d399";
    default:         return "rgba(255,255,255,0.30)";
  }
}

function riskBarColor(score: number): string {
  if (score >= 86) return "#f43f5e";
  if (score >= 61) return "#f97316";
  if (score >= 31) return "#eab308";
  return "#10b981";
}

function riskScoreColor(score: number): string {
  if (score >= 86) return "#f87171";
  if (score >= 61) return "#fb923c";
  if (score >= 31) return "#facc15";
  return "#34d399";
}

function statusStyle(s: string): React.CSSProperties {
  switch (s) {
    case "OPEN":         return { background: "rgba(0,255,242,0.08)",   color: "#67e8f9", borderColor: "rgba(0,255,242,0.30)"   };
    case "ACKNOWLEDGED": return { background: "rgba(234,179,8,0.08)",  color: "#facc15", borderColor: "rgba(234,179,8,0.30)"   };
    default:             return { background: "rgba(16,185,129,0.08)", color: "#34d399", borderColor: "rgba(16,185,129,0.30)"  };
  }
}