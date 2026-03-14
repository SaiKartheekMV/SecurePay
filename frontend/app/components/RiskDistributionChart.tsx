import { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { RiskDistribution } from "../types";

export default function RiskDistributionChart({
  distribution,
}: {
  distribution: RiskDistribution;
}) {
  const [hovered, setHovered] = useState(false);

  const data = [
    { name: "LOW",      value: distribution.LOW,      color: "#10b981", border: "rgba(16,185,129,0.30)",  bg: "rgba(16,185,129,0.08)",  text: "#34d399" },
    { name: "MEDIUM",   value: distribution.MEDIUM,   color: "#3b82f6", border: "rgba(59,130,246,0.30)",  bg: "rgba(59,130,246,0.08)",  text: "#60a5fa" },
    { name: "HIGH",     value: distribution.HIGH,     color: "#f59e0b", border: "rgba(245,158,11,0.30)",  bg: "rgba(245,158,11,0.08)",  text: "#fbbf24" },
    { name: "CRITICAL", value: distribution.CRITICAL, color: "#ff2d78", border: "rgba(255,45,120,0.30)",  bg: "rgba(255,45,120,0.08)",  text: "#fb7185" },
  ];

  const total = data.reduce((sum, d) => sum + d.value, 0);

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
          {`// THREAT CLASSIFICATION`}
        </p>
        <h3 className="cp-orb" style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.15em", color: "#67e8f9", textTransform: "uppercase", lineHeight: 1.2 }}>
          Risk Tier Distribution
        </h3>
      </div>

      {/* Chart + Legend */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", gap: 16, minWidth: 0 }}>

        {/* Pie */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <defs>
                {data.map((d) => (
                  <filter key={d.name} id={`glow-${d.name}`}>
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                ))}
              </defs>

              <Pie
                dataKey="value"
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={88}
                strokeWidth={1}
                stroke="#0a0a0f"
                paddingAngle={2}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                    opacity={0.85}
                    filter={`url(#glow-${entry.name})`}
                  />
                ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  backgroundColor: "#0a0a0f",
                  border: "1px solid rgba(0,255,242,0.20)",
                  borderRadius: 2,
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  color: "var(--cyan)",
                }}
                itemStyle={{ color: "rgba(255,255,255,0.60)" }}
                labelStyle={{ color: "var(--cyan)", letterSpacing: "0.2em" }}
                formatter={(value) => [`${value} transactions`, "COUNT"]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 120, flexShrink: 0 }}>
          {data.map((d) => {
            const pct = total > 0 ? ((d.value / total) * 100).toFixed(1) : "0.0";
            return (
              <div
                key={d.name}
                style={{
                  border: `1px solid ${d.border}`,
                  background: d.bg,
                  borderRadius: 2,
                  padding: "8px 12px",
                }}
              >
                {/* Name + percentage */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                  <span className="cp-mono" style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700, color: d.text }}>
                    {d.name}
                  </span>
                  <span className="cp-mono" style={{ fontSize: 10, color: d.text, opacity: 0.70 }}>
                    {pct}%
                  </span>
                </div>

                {/* Mini bar */}
                <div style={{ height: 1, width: "100%", background: "rgba(255,255,255,0.05)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: d.color, opacity: 0.70, transition: "width 0.7s ease" }} />
                </div>

                {/* Count */}
                <p className="cp-mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", marginTop: 4, lineHeight: 1.3 }}>
                  {d.value.toLocaleString()} txn
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Centre donut label */}
      <div style={{
        pointerEvents: "none",
        position: "absolute",
        zIndex: 20,
        top: "calc(50% + 12px)",
        left: "calc(50% - 60px)",
        width: 80,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <span className="cp-orb" style={{ fontSize: "1.15rem", fontWeight: 900, color: "#67e8f9", lineHeight: 1 }}>
          {total.toLocaleString()}
        </span>
        <span className="cp-mono" style={{ fontSize: 8, letterSpacing: "0.2em", color: "rgba(0,255,242,0.40)", textTransform: "uppercase", marginTop: 3 }}>
          Total
        </span>
      </div>

      {/* Footer scan line */}
      <div style={{ position: "relative", zIndex: 10, marginTop: 12, height: 1, width: "100%", background: "linear-gradient(90deg, transparent, rgba(0,255,242,0.20), transparent)" }} />

      {/* Footer label */}
      <p className="cp-mono" style={{ marginTop: 8, fontSize: 9, letterSpacing: "0.25em", color: "rgba(0,255,242,0.25)", textTransform: "uppercase", textAlign: "right" }}>
        {`SYS:RISK-CLASSIFIER \u00a0`}
        <span className="cp-blink">{`\u2588`}</span>
      </p>
    </div>
  );
}