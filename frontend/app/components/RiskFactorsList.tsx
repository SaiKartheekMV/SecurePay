import { useState } from "react";
import type { RiskFactor } from "../types";

export default function RiskFactorsList({ factors }: { factors: RiskFactor[] }) {
  const [hovered, setHovered] = useState(false);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const maxImpact = Math.max(...factors.map((f) => Math.abs(f.impact)), 0.001);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        background: "#0a0a0f",
        border: `1px solid ${hovered ? "rgba(0,255,242,0.25)" : "rgba(0,255,242,0.10)"}`,
        borderRadius: 4,
        padding: 20,
        transition: "border-color 0.3s ease",
      }}
    >
      {/* Corner brackets */}
      {[
        { top: 0,    left: 0,     borderWidth: "1px 0 0 1px" },
        { top: 0,    right: 0,    borderWidth: "1px 1px 0 0" },
        { bottom: 0, left: 0,     borderWidth: "0 0 1px 1px" },
        { bottom: 0, right: 0,    borderWidth: "0 1px 1px 0" },
      ].map((pos, i) => (
        <span key={i} style={{ position: "absolute", width: 10, height: 10, borderColor: "rgba(0,255,242,0.40)", borderStyle: "solid", ...pos }} />
      ))}

      {/* Grid overlay */}
      <div style={{
        pointerEvents: "none",
        position: "absolute",
        inset: 0,
        opacity: 0.025,
        backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 23px,#00fff2 24px)",
      }} />

      {/* Header */}
      <div style={{ position: "relative", zIndex: 10, marginBottom: 16 }}>
        <p className="cp-mono" style={{ fontSize: 9, letterSpacing: "0.35em", color: "rgba(0,255,242,0.40)", textTransform: "uppercase", marginBottom: 4 }}>
          {`// SHAP ANALYSIS`}
        </p>
        <h3 className="cp-orb" style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.15em", color: "#67e8f9", textTransform: "uppercase", lineHeight: 1.2 }}>
          Top Risk Factors
        </h3>
      </div>

      {/* List */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", gap: 8 }}>
        {factors.length === 0 ? (
          <p className="cp-mono" style={{ fontSize: 11, letterSpacing: "0.2em", color: "rgba(0,255,242,0.30)", textTransform: "uppercase", padding: "16px 0", textAlign: "center" }}>
            <span className="cp-blink">{`\u2588`}</span>
            {` NO RISK VECTORS IDENTIFIED`}
          </p>
        ) : (
          factors.map((factor, index) => {
            const isRisk   = factor.direction === "increases_risk";
            const barWidth = `${(Math.abs(factor.impact) / maxImpact) * 100}%`;
            const isRowHovered = hoveredRow === factor.feature;

            const riskBorder = "rgba(255,45,120,0.15)";
            const safeBorder = "rgba(16,185,129,0.15)";
            const riskBg     = isRowHovered ? "rgba(255,45,120,0.07)" : "rgba(255,45,120,0.04)";
            const safeBg     = isRowHovered ? "rgba(16,185,129,0.07)" : "rgba(16,185,129,0.04)";

            return (
              <div
                key={factor.feature}
                onMouseEnter={() => setHoveredRow(factor.feature)}
                onMouseLeave={() => setHoveredRow(null)}
                style={{
                  border: `1px solid ${isRisk ? riskBorder : safeBorder}`,
                  background: isRisk ? riskBg : safeBg,
                  borderRadius: 2,
                  padding: "12px 16px",
                  transition: "background 0.2s ease",
                }}
              >
                {/* Top row: rank + name + value */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>

                  {/* Left: rank + name + direction */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                    <span className="cp-mono" style={{ fontSize: 9, color: "rgba(0,255,242,0.30)", letterSpacing: "0.1em", flexShrink: 0 }}>
                      {`#${String(index + 1).padStart(2, "0")}`}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <p className="cp-mono" style={{
                        fontSize: 11,
                        letterSpacing: "0.1em",
                        color: "rgba(255,255,255,0.70)",
                        textTransform: "uppercase",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        lineHeight: 1.3,
                      }}>
                        {factor.feature}
                      </p>
                      <p className="cp-mono" style={{
                        fontSize: 9,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        marginTop: 2,
                        lineHeight: 1.3,
                        color: isRisk ? "rgba(251,113,133,0.60)" : "rgba(52,211,153,0.60)",
                      }}>
                        {isRisk ? "\u2b06 increases risk" : "\u2b07 decreases risk"}
                      </p>
                    </div>
                  </div>

                  {/* Right: impact value */}
                  <span className="cp-orb" style={{
                    fontSize: 14,
                    fontWeight: 900,
                    flexShrink: 0,
                    fontVariantNumeric: "tabular-nums",
                    lineHeight: 1.2,
                    color: isRisk ? "#fb7185" : "#34d399",
                  }}>
                    {isRisk ? "+" : ""}{factor.impact.toFixed(3)}
                  </span>
                </div>

                {/* Impact bar */}
                <div style={{ height: 1, width: "100%", background: "rgba(255,255,255,0.05)", overflow: "hidden" }}>
                  <div style={{
                    height: "100%",
                    width: barWidth,
                    background: isRisk ? "#f43f5e" : "#10b981",
                    opacity: 0.6,
                    transition: "width 0.7s ease",
                  }} />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer scan line */}
      <div style={{ position: "relative", zIndex: 10, marginTop: 16, height: 1, width: "100%", background: "linear-gradient(90deg, transparent, rgba(0,255,242,0.20), transparent)" }} />

      {/* Footer label */}
      <p className="cp-mono" style={{ marginTop: 8, fontSize: 9, letterSpacing: "0.25em", color: "rgba(0,255,242,0.25)", textTransform: "uppercase", textAlign: "right" }}>
        {`SYS:SHAP-EXPLAINER \u00a0`}
        <span className="cp-blink">{`\u2588`}</span>
      </p>
    </div>
  );
}