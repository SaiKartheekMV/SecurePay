/* eslint-disable react/jsx-no-comment-textnodes */
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";

import { getTransaction } from "../../lib/api";

export default function TransactionDetail() {
  const params = useParams<{ id: string }>();
  const transactionId = params.id;

  const { data, error, isLoading } = useSWR(
    transactionId ? `/transactions/${transactionId}` : null,
    () => getTransaction(transactionId).then((response) => response.data),
  );

  // ── Error ────────────────────────────────────────────────────────────────
  if (error) {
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
          {corners("rose")}
          <p style={labelStyle("rgba(255,45,120,0.50)")}>✕ UPLINK FAILURE</p>
          <p style={{
            fontFamily: "'Orbitron',monospace",
            fontSize: "14px",
            fontWeight: 700,
            letterSpacing: "0.15em",
            color: "#f87171",
            textTransform: "uppercase",
          }}>
            Failed to load transaction.
          </p>
        </div>
      </>
    );
  }

  // ── Loading ───────────────────────────────────────────────────────────────
  if (isLoading || !data) {
    return (
      <>
        <style>{sharedStyles}</style>
        <div style={{ display:"flex", minHeight:"40vh", alignItems:"center", justifyContent:"center" }}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"16px" }}>
            <div style={{ position:"relative", width:"56px", height:"56px", flexShrink:0 }}>
              <div style={{
                position:"absolute", inset:0,
                border:"1px solid rgba(0,255,242,0.30)",
                borderRadius:"2px",
                animation:"spin 3s linear infinite",
              }} />
              <div style={{
                position:"absolute", inset:"8px",
                border:"1px solid rgba(0,255,242,0.50)",
                borderRadius:"2px",
                animation:"spinReverse 2s linear infinite",
              }} />
              <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontFamily:"'Orbitron',monospace", fontSize:"10px", color:"rgba(0,255,242,0.80)" }}>⧭</span>
              </div>
            </div>
            <p style={{
              fontFamily: "'Orbitron',monospace",
              fontSize: "11px",
              letterSpacing: "0.3em",
              color: "rgba(0,255,242,0.80)",
              textTransform: "uppercase",
            }}>
              Loading transaction...
            </p>
          </div>
        </div>
      </>
    );
  }

  // ── Main ──────────────────────────────────────────────────────────────────
  return (
    <div style={{ width:"100%", maxWidth:"1024px", display:"flex", flexDirection:"column", gap:"24px" }}>
      <style>{sharedStyles}</style>

      {/* ── Header ── */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          border: "1px solid rgba(0,255,242,0.15)",
          background: "#0a0a0f",
          padding: "24px",
          borderRadius: "4px",
        }}
      >
        <div className="txd-topbar" style={{ position:"absolute", top:0, left:0, right:0 }} />
        {corners("cyan", "thick")}

        <div style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}>
          <div style={{ minWidth:0 }}>
            <p style={labelStyle("rgba(0,255,242,0.40)")}>// TRANSACTION DETAIL</p>
            <h1 style={{
              fontFamily: "'Orbitron',monospace",
              fontSize: "clamp(1rem,2.5vw,1.4rem)",
              fontWeight: 900,
              letterSpacing: "0.1em",
              color: "#67e8f9",
              textTransform: "uppercase",
              lineHeight: 1.2,
              margin: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}>
              {data.transaction_id}
            </h1>
          </div>
          <span style={{
            fontFamily: "'Share Tech Mono',monospace",
            fontSize: "10px",
            letterSpacing: "0.15em",
            fontWeight: 700,
            textTransform: "uppercase",
            padding: "6px 12px",
            borderRadius: "2px",
            flexShrink: 0,
            border: `1px solid ${riskBorderColor(data.risk_tier)}`,
            background: riskBgColor(data.risk_tier),
            color: riskTextColor(data.risk_tier),
          }}>
            {data.risk_tier}
          </span>
        </div>
      </div>

      {/* ── Stats Grid ── */}
      <div className="txd-stats-grid">
        <Card label="User ID"          value={data.user_id}                                          mono />
        <Card label="Amount"           value={`$${data.amount.toFixed(2)}`}                                />
        <Card label="Risk Score"       value={data.risk_score.toFixed(2)}                                  />
        <Card label="Fraud"            value={data.is_fraud ? "Flagged" : "Clean"}
              accentColor={data.is_fraud ? "#f87171" : "#34d399"}                                          />
        <Card label="Transaction Type" value={data.txn_type}                                               />
        <Card label="ML Score"         value={data.ml_score.toFixed(2)}                                    />
        <Card label="Rule Boost"       value={data.rule_score_boost.toFixed(2)}                            />
        <Card label="Timestamp"        value={new Date(data.transaction_time).toLocaleString()}            />
      </div>

      {/* ── Balance + Risk Breakdown ── */}
      <div className="txd-split-grid">

        {/* Balance Context */}
        <div style={panelStyle}>
          {corners("cyan")}
          <div style={{ position:"relative", zIndex:10, marginBottom:"16px" }}>
            <p style={labelStyle("rgba(0,255,242,0.40)")}>// BALANCE VECTORS</p>
            <h2 style={sectionHeading}>Balance Context</h2>
          </div>
          <div style={{ position:"relative", zIndex:10, display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:"12px" }}>
            <Card label="Balance Before"     value={`$${(data.balance_before ?? 0).toFixed(2)}`}      compact />
            <Card label="Balance After"      value={`$${(data.balance_after ?? 0).toFixed(2)}`}       compact />
            <Card label="Destination Before" value={`$${(data.dest_balance_before ?? 0).toFixed(2)}`} compact />
            <Card label="Destination After"  value={`$${(data.dest_balance_after ?? 0).toFixed(2)}`}  compact />
          </div>
        </div>

        {/* Risk Breakdown */}
        <div style={panelStyle}>
          {corners("cyan")}
          <div style={{ position:"relative", zIndex:10, marginBottom:"16px" }}>
            <p style={labelStyle("rgba(0,255,242,0.40)")}>// SUB-SCORE ANALYSIS</p>
            <h2 style={sectionHeading}>Risk Breakdown</h2>
          </div>
          <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", gap:"12px" }}>
            {Object.entries(data.sub_scores).map(([key, value]) => (
              <div
                key={key}
                style={{
                  border: "1px solid rgba(0,255,242,0.10)",
                  background: "rgba(0,255,242,0.05)",
                  padding: "12px 16px",
                  borderRadius: "2px",
                }}
              >
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:"8px", marginBottom:"8px" }}>
                  <span style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "10px",
                    letterSpacing: "0.1em",
                    color: "rgba(255,255,255,0.50)",
                    textTransform: "uppercase",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}>
                    {key}
                  </span>
                  <span style={{
                    fontFamily: "'Orbitron',monospace",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#67e8f9",
                    fontVariantNumeric: "tabular-nums",
                    flexShrink: 0,
                  }}>
                    {(value as number).toFixed(2)}
                  </span>
                </div>
                <div style={{ height:"1px", width:"100%", background:"rgba(255,255,255,0.05)", overflow:"hidden" }}>
                  <div style={{
                    height: "100%",
                    width: `${Math.min(100, value as number)}%`,
                    background: "#00fff2",
                    opacity: 0.7,
                    transition: "width 0.7s ease",
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Rules Fired ── */}
      <div style={panelStyle}>
        {corners("cyan")}
        <div style={{ position:"relative", zIndex:10, marginBottom:"16px" }}>
          <p style={labelStyle("rgba(0,255,242,0.40)")}>// RULE ENGINE OUTPUT</p>
          <h2 style={sectionHeading}>Rules Fired</h2>
        </div>
        <div style={{ position:"relative", zIndex:10 }}>
          {data.rules_fired.length ? (
            <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
              {data.rules_fired.map((rule: string) => (
                <span
                  key={rule}
                  style={{
                    fontFamily: "'Share Tech Mono',monospace",
                    fontSize: "10px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    border: "1px solid rgba(245,158,11,0.30)",
                    background: "rgba(245,158,11,0.10)",
                    color: "#fbbf24",
                    padding: "6px 12px",
                    borderRadius: "2px",
                  }}
                >
                  {rule}
                </span>
              ))}
            </div>
          ) : (
            <p style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "11px",
              letterSpacing: "0.15em",
              color: "rgba(0,255,242,0.30)",
              textTransform: "uppercase",
            }}>
              No rules were triggered for this transaction.
            </p>
          )}
        </div>
      </div>

      {/* ── Back link ── */}
      <BackLink href="/transactions" label="← Back to transactions" />
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function Card({
  label,
  value,
  mono = false,
  compact = false,
  accentColor = "rgba(255,255,255,0.70)",
}: {
  label: string;
  value: string;
  mono?: boolean;
  compact?: boolean;
  accentColor?: string;
}) {
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        border: "1px solid rgba(0,255,242,0.10)",
        background: "#0a0a0f",
        padding: compact ? "10px 12px" : "16px",
        borderRadius: "2px",
      }}
    >
      <p style={{
        fontFamily: "'Share Tech Mono',monospace",
        fontSize: "9px",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.25)",
        marginBottom: "6px",
        lineHeight: 1.3,
      }}>
        {label}
      </p>
      <p style={{
        fontFamily: mono ? "'Share Tech Mono',monospace" : "'Orbitron',monospace",
        fontSize: mono ? "12px" : "14px",
        fontWeight: mono ? 400 : 900,
        lineHeight: 1.3,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        color: accentColor,
        margin: 0,
      }}>
        {value}
      </p>
    </div>
  );
}

function BackLink({ href, label }: { href: string; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      href={href}
      style={{
        fontFamily: "'Share Tech Mono',monospace",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        border: hovered ? "1px solid rgba(0,255,242,0.40)" : "1px solid rgba(0,255,242,0.20)",
        background: hovered ? "rgba(0,255,242,0.10)" : "rgba(0,255,242,0.05)",
        padding: "8px 16px",
        fontSize: "11px",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: hovered ? "#67e8f9" : "rgba(0,255,242,0.70)",
        borderRadius: "2px",
        textDecoration: "none",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </Link>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function corners(color: "cyan" | "rose", weight: "normal" | "thick" = "normal") {
  const c = color === "cyan" ? "rgba(0,255,242,0.40)" : "rgba(255,45,120,0.40)";
  const w = weight === "thick" ? "2px" : "1px";
  const s = weight === "thick" ? "16px" : "12px";
  const base: React.CSSProperties = { position:"absolute", width:s, height:s, pointerEvents:"none" };
  return (
    <>
      <span style={{ ...base, top:0, left:0,     borderTop:`${w} solid ${c}`,    borderLeft:`${w} solid ${c}` }} />
      <span style={{ ...base, top:0, right:0,    borderTop:`${w} solid ${c}`,    borderRight:`${w} solid ${c}` }} />
      <span style={{ ...base, bottom:0, left:0,  borderBottom:`${w} solid ${c}`, borderLeft:`${w} solid ${c}` }} />
      <span style={{ ...base, bottom:0, right:0, borderBottom:`${w} solid ${c}`, borderRight:`${w} solid ${c}` }} />
    </>
  );
}

function labelStyle(color: string): React.CSSProperties {
  return {
    fontFamily: "'Share Tech Mono',monospace",
    fontSize: "9px",
    letterSpacing: "0.35em",
    color,
    textTransform: "uppercase",
    marginBottom: "4px",
  };
}

const sectionHeading: React.CSSProperties = {
  fontFamily: "'Orbitron',monospace",
  fontSize: "14px",
  fontWeight: 700,
  letterSpacing: "0.15em",
  color: "#67e8f9",
  textTransform: "uppercase",
  lineHeight: 1.2,
  margin: 0,
};

const panelStyle: React.CSSProperties = {
  position: "relative",
  overflow: "hidden",
  border: "1px solid rgba(0,255,242,0.10)",
  background: "#0a0a0f",
  padding: "20px",
  borderRadius: "4px",
};

function riskBgColor(tier: string): string {
  switch (tier) {
    case "CRITICAL": return "rgba(255,45,120,0.10)";
    case "HIGH":     return "rgba(249,115,22,0.10)";
    case "MEDIUM":   return "rgba(245,158,11,0.10)";
    case "LOW":      return "rgba(16,185,129,0.10)";
    default:         return "rgba(255,255,255,0.05)";
  }
}
function riskTextColor(tier: string): string {
  switch (tier) {
    case "CRITICAL": return "#f87171";
    case "HIGH":     return "#fb923c";
    case "MEDIUM":   return "#fbbf24";
    case "LOW":      return "#34d399";
    default:         return "rgba(255,255,255,0.40)";
  }
}
function riskBorderColor(tier: string): string {
  switch (tier) {
    case "CRITICAL": return "rgba(255,45,120,0.30)";
    case "HIGH":     return "rgba(249,115,22,0.30)";
    case "MEDIUM":   return "rgba(245,158,11,0.30)";
    case "LOW":      return "rgba(16,185,129,0.30)";
    default:         return "rgba(255,255,255,0.10)";
  }
}

// ── Shared styles — keyframes + responsive grids only ─────────────────────────
const sharedStyles = `
  @keyframes cp-scan    { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
  @keyframes spin        { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes spinReverse { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }

  .txd-topbar {
    height: 1px;
    background: linear-gradient(90deg,transparent,#00fff2,#ff2d78,#00fff2,transparent);
    background-size: 200% 100%;
    animation: cp-scan 4s linear infinite;
  }
  .txd-stats-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }
  @media (min-width: 640px) {
    .txd-stats-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 1280px) {
    .txd-stats-grid { grid-template-columns: repeat(4, 1fr); }
  }
  .txd-split-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  @media (min-width: 1280px) {
    .txd-split-grid { grid-template-columns: repeat(2, 1fr); }
  }
`;

// need useState for BackLink hover
import { useState } from "react";