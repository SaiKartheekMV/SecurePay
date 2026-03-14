import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useState } from "react";
import type { FraudTrendPoint } from "../types";

export default function FraudTrendChart({ data }: { data: FraudTrendPoint[] }) {
  const [hovered, setHovered] = useState(false);

  const formatted = data.map((point) => ({
    ...point,
    timeLabel: new Date(point.timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }));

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
        opacity: 0.03,
        backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 23px,#00fff2 24px)",
      }} />

      {/* Header */}
      <div style={{ position: "relative", zIndex: 10, marginBottom: 20, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <p className="cp-mono" style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.35em", color: "rgba(0,255,242,0.40)", marginBottom: 4 }}>
            {`// TEMPORAL ANALYSIS`}
          </p>
          <h3 className="cp-orb" style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", lineHeight: 1.2, color: "#67e8f9" }}>
            Fraud Trend — Last 24h
          </h3>
        </div>

        {/* Badge */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          border: "1px solid rgba(244,63,94,0.30)",
          background: "rgba(244,63,94,0.05)",
          padding: "6px 12px",
          borderRadius: 2,
          flexShrink: 0,
        }}>
          <span className="cp-blink" style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#fb7185", flexShrink: 0 }} />
          <span className="cp-mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "#fb7185", whiteSpace: "nowrap" }}>
            Fraud Rate
          </span>
        </div>
      </div>

      {/* Chart */}
      <div style={{ position: "relative", zIndex: 10, width: "100%" }}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formatted} margin={{ top: 8, right: 16, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="fraudLineGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="#ff2d78" stopOpacity={0.4} />
                <stop offset="50%"  stopColor="#ff2d78" stopOpacity={1}   />
                <stop offset="100%" stopColor="#ff2d78" stopOpacity={0.4} />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <CartesianGrid strokeDasharray="1 4" stroke="rgba(0,255,242,0.06)" />

            <XAxis
              dataKey="timeLabel"
              stroke="rgba(0,255,242,0.10)"
              tick={{ fill: "rgba(0,255,242,0.35)", fontSize: 10, fontFamily: "'Share Tech Mono', monospace" }}
              tickLine={false}
              axisLine={{ stroke: "rgba(0,255,242,0.10)" }}
            />

            <YAxis
              stroke="rgba(0,255,242,0.10)"
              tick={{ fill: "rgba(0,255,242,0.35)", fontSize: 10, fontFamily: "'Share Tech Mono', monospace" }}
              tickLine={false}
              axisLine={{ stroke: "rgba(0,255,242,0.10)" }}
              tickFormatter={(v: number) => v.toFixed(2)}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0a0a0f",
                border: "1px solid rgba(255,45,120,0.30)",
                borderRadius: 2,
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: 11,
                color: "#ff2d78",
                letterSpacing: "0.1em",
              }}
              labelStyle={{
                color: "rgba(0,255,242,0.60)",
                fontSize: 10,
                letterSpacing: "0.2em",
                marginBottom: 4,
              }}
              itemStyle={{ color: "#ff2d78" }}
              cursor={{ stroke: "rgba(0,255,242,0.15)", strokeWidth: 1, strokeDasharray: "4 4" }}
              formatter={(value: number) => [value.toFixed(4), "FRAUD RATE"]}
            />

            <Line
              type="monotone"
              dataKey="fraud_rate"
              stroke="#ff2d78"
              strokeWidth={1.5}
              name="Fraud Rate"
              dot={{ fill: "#ff2d78", r: 3, strokeWidth: 0 }}
              activeDot={{
                r: 5,
                fill: "#ff2d78",
                stroke: "rgba(255,45,120,0.4)",
                strokeWidth: 4,
                filter: "url(#glow)",
              }}
              filter="url(#glow)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom scan line */}
      <div style={{ position: "relative", zIndex: 10, marginTop: 12, height: 1, width: "100%", background: "linear-gradient(to right, transparent, rgba(0,255,242,0.20), transparent)" }} />

      {/* Footer label */}
      <p className="cp-mono" style={{ marginTop: 8, textAlign: "right", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.25em", color: "rgba(0,255,242,0.25)" }}>
        {`SYS:BLOCKSMITHS-ENGINE \u00a0\u2588`}
      </p>
    </div>
  );
}