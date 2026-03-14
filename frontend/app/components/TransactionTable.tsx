import Link from "next/link";
import type { TransactionResponse } from "../types";

export default function TransactionTable({
  transactions,
}: {
  transactions: TransactionResponse[];
}) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        border: "1px solid rgba(0,255,242,0.10)",
        background: "#0a0a0f",
        borderRadius: "4px",
        transition: "border-color 0.3s ease",
      }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(0,255,242,0.20)")}
      onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(0,255,242,0.10)")}
    >
      <style>{`
        @keyframes cp-pulse { 0%,100%{opacity:1} 50%{opacity:0.25} }
        .txn-blink { animation: cp-pulse 1.5s ease-in-out infinite; }
        .txn-row:hover td { background: rgba(0,255,242,0.025); }
        .txn-link {
          color: rgba(0,255,242,0.70);
          font-family: 'Share Tech Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          transition: color 0.2s;
          display: block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          text-decoration: none;
        }
        .txn-link:hover { color: #00fff2; text-decoration: underline; text-underline-offset: 3px; }
        .txn-inspect {
          font-family: 'Share Tech Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(0,255,242,0.50);
          border: 1px solid rgba(0,255,242,0.15);
          background: rgba(0,255,242,0.04);
          padding: 5px 12px;
          border-radius: 2px;
          clip-path: polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%);
          transition: color 0.2s, border-color 0.2s, background 0.2s;
          display: inline-block;
          white-space: nowrap;
          text-decoration: none;
        }
        .txn-inspect:hover {
          color: #00fff2;
          border-color: rgba(0,255,242,0.40);
          background: rgba(0,255,242,0.08);
        }
        .txn-divider tr {
          border-bottom: 1px solid rgba(0,255,242,0.05);
        }
      `}</style>

      {/* Corner brackets */}
      <span style={{ position:"absolute", top:0, left:0, zIndex:10, width:"12px", height:"12px", borderTop:"1px solid rgba(0,255,242,0.40)", borderLeft:"1px solid rgba(0,255,242,0.40)", pointerEvents:"none" }} />
      <span style={{ position:"absolute", top:0, right:0, zIndex:10, width:"12px", height:"12px", borderTop:"1px solid rgba(0,255,242,0.40)", borderRight:"1px solid rgba(0,255,242,0.40)", pointerEvents:"none" }} />
      <span style={{ position:"absolute", bottom:0, left:0, zIndex:10, width:"12px", height:"12px", borderBottom:"1px solid rgba(0,255,242,0.40)", borderLeft:"1px solid rgba(0,255,242,0.40)", pointerEvents:"none" }} />
      <span style={{ position:"absolute", bottom:0, right:0, zIndex:10, width:"12px", height:"12px", borderBottom:"1px solid rgba(0,255,242,0.40)", borderRight:"1px solid rgba(0,255,242,0.40)", pointerEvents:"none" }} />

      {/* Grid overlay */}
      <div
        style={{
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
          opacity: 0.02,
          backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 23px,#00fff2 24px)",
        }}
      />

      {/* Scrollable table wrapper */}
      <div style={{ width: "100%", overflowX: "auto" }}>
        <table style={{ width: "100%", tableLayout: "fixed", minWidth: "640px", borderCollapse: "collapse" }}>
          <colgroup>
            <col style={{ width: "22%" }} />
            <col style={{ width: "16%" }} />
            <col style={{ width: "16%" }} />
            <col style={{ width: "18%" }} />
            <col style={{ width: "14%" }} />
            <col style={{ width: "14%" }} />
          </colgroup>

          <thead>
            <tr style={{ borderBottom: "1px solid rgba(0,255,242,0.10)", background: "rgba(0,255,242,0.03)" }}>
              {(
                [
                  ["Transaction ID", "left"],
                  ["User",           "left"],
                  ["Amount",         "left"],
                  ["Risk Score",     "left"],
                  ["Tier",           "left"],
                  ["Action",         "right"],
                ] as [string, string][]
              ).map(([h, align]) => (
                <th
                  key={h}
                  style={{
                    fontFamily: "'Orbitron', monospace",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    color: "rgba(0,255,242,0.50)",
                    textTransform: "uppercase",
                    textAlign: align as "left" | "right",
                    padding: "12px 16px",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="txn-divider">
            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    padding: "40px 24px",
                    textAlign: "center",
                    fontSize: "11px",
                    letterSpacing: "0.3em",
                    color: "rgba(0,255,242,0.25)",
                    textTransform: "uppercase",
                  }}
                >
                  <span className="txn-blink">█</span>
                  {` NO TRANSACTION RECORDS FOUND `}
                  <span className="txn-blink">█</span>
                </td>
              </tr>
            ) : (
              transactions.map((txn) => (
                <tr key={txn.transaction_id} className="txn-row" style={{ transition: "background 0.15s" }}>

                  {/* Transaction ID */}
                  <td style={{ padding: "12px 16px", overflow: "hidden", maxWidth: 0 }}>
                    <Link href={`/transactions/${txn.transaction_id}`} className="txn-link">
                      {txn.transaction_id}
                    </Link>
                  </td>

                  {/* User ID */}
                  <td style={{ padding: "12px 16px", overflow: "hidden", maxWidth: 0 }}>
                    <span
                      style={{
                        fontFamily: "'Share Tech Mono', monospace",
                        fontSize: "11px",
                        letterSpacing: "0.08em",
                        color: "rgba(255,255,255,0.45)",
                        display: "block",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {txn.user_id}
                    </span>
                  </td>

                  {/* Amount */}
                  <td style={{ padding: "12px 16px" }}>
                    <span
                      style={{
                        fontFamily: "'Orbitron', monospace",
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "rgba(255,255,255,0.70)",
                        fontVariantNumeric: "tabular-nums",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ${txn.amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>

                  {/* Risk Score */}
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div
                        style={{
                          height: "1px",
                          width: "40px",
                          background: "rgba(255,255,255,0.05)",
                          overflow: "hidden",
                          flexShrink: 0,
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${Math.min(txn.risk_score, 100)}%`,
                            background: riskBarColor(txn.risk_tier),
                            transition: "width 0.7s ease",
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontFamily: "'Share Tech Mono', monospace",
                          fontSize: "11px",
                          fontWeight: 700,
                          fontVariantNumeric: "tabular-nums",
                          color: riskScoreColor(txn.risk_tier),
                        }}
                      >
                        {txn.risk_score.toFixed(2)}
                      </span>
                    </div>
                  </td>

                  {/* Tier badge */}
                  <td style={{ padding: "12px 16px" }}>
                    <span
                      style={{
                        fontFamily: "'Share Tech Mono', monospace",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "2px 8px",
                        fontSize: "10px",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        fontWeight: 700,
                        borderRadius: "2px",
                        border: `1px solid ${tierBorderColor(txn.risk_tier)}`,
                        background: tierBgColor(txn.risk_tier),
                        color: tierTextColor(txn.risk_tier),
                      }}
                    >
                      <span
                        className={txn.risk_tier === "CRITICAL" ? "txn-blink" : ""}
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          flexShrink: 0,
                          display: "inline-block",
                          background: tierDotColor(txn.risk_tier),
                        }}
                      />
                      {txn.risk_tier}
                    </span>
                  </td>

                  {/* Action */}
                  <td style={{ padding: "12px 16px", textAlign: "right" }}>
                    <Link href={`/transactions/${txn.transaction_id}`} className="txn-inspect">
                      ⧭ Inspect
                    </Link>
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 16px",
          borderTop: "1px solid rgba(0,255,242,0.06)",
        }}
      >
        <p
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "9px",
            letterSpacing: "0.2em",
            color: "rgba(0,255,242,0.20)",
            textTransform: "uppercase",
          }}
        >
          SYS:TRANSACTION-LEDGER
        </p>
        <p
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "9px",
            letterSpacing: "0.2em",
            color: "rgba(0,255,242,0.20)",
            textTransform: "uppercase",
          }}
        >
          {`${transactions.length} RECORD${transactions.length !== 1 ? "S" : ""} `}
          <span className="txn-blink">█</span>
        </p>
      </div>
    </div>
  );
}

// ── Helper functions returning plain CSS values ──────────────────────────────

function tierBgColor(tier: string): string {
  switch (tier) {
    case "CRITICAL": return "rgba(255,45,120,0.10)";
    case "HIGH":     return "rgba(249,115,22,0.10)";
    case "MEDIUM":   return "rgba(245,158,11,0.10)";
    case "LOW":      return "rgba(16,185,129,0.10)";
    default:         return "rgba(255,255,255,0.05)";
  }
}

function tierTextColor(tier: string): string {
  switch (tier) {
    case "CRITICAL": return "#f87171";
    case "HIGH":     return "#fb923c";
    case "MEDIUM":   return "#fbbf24";
    case "LOW":      return "#34d399";
    default:         return "rgba(255,255,255,0.40)";
  }
}

function tierBorderColor(tier: string): string {
  switch (tier) {
    case "CRITICAL": return "rgba(255,45,120,0.30)";
    case "HIGH":     return "rgba(249,115,22,0.30)";
    case "MEDIUM":   return "rgba(245,158,11,0.30)";
    case "LOW":      return "rgba(16,185,129,0.30)";
    default:         return "rgba(255,255,255,0.10)";
  }
}

function tierDotColor(tier: string): string {
  switch (tier) {
    case "CRITICAL": return "#f87171";
    case "HIGH":     return "#fb923c";
    case "MEDIUM":   return "#fbbf24";
    case "LOW":      return "#34d399";
    default:         return "rgba(255,255,255,0.30)";
  }
}

function riskBarColor(tier: string): string {
  switch (tier) {
    case "CRITICAL": return "#f43f5e";
    case "HIGH":     return "#f97316";
    case "MEDIUM":   return "#f59e0b";
    case "LOW":      return "#10b981";
    default:         return "rgba(255,255,255,0.20)";
  }
}

function riskScoreColor(tier: string): string {
  switch (tier) {
    case "CRITICAL": return "#f87171";
    case "HIGH":     return "#fb923c";
    case "MEDIUM":   return "#fbbf24";
    case "LOW":      return "#34d399";
    default:         return "rgba(255,255,255,0.40)";
  }
}