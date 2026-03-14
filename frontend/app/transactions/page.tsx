"use client";

import { useState } from "react";
import useSWR from "swr";

import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";
import { getTransactions } from "../lib/api";
import type { TransactionResponse } from "../types";

export default function TransactionsPage() {
  const [page, setPage] = useState(1);

  const { data, error, mutate, isLoading } = useSWR(
    ["/transactions", page],
    () => getTransactions(page, 20).then((response) => response.data),
    { revalidateOnFocus: false },
  );

  const transactions: TransactionResponse[] = data?.transactions || [];
  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.page_size)) : 1;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "32px" }}>
      <style>{sharedStyles}</style>

      <TransactionForm onSuccess={() => mutate()} />

      <section style={{ width: "100%" }}>

        {/* Section header */}
        <div style={{ marginBottom: "20px" }}>
          <p style={{
            fontFamily: "'Share Tech Mono',monospace",
            fontSize: "9px",
            letterSpacing: "0.35em",
            color: "rgba(0,255,242,0.40)",
            textTransform: "uppercase",
            marginBottom: "4px",
          }}>
            {`// TRANSACTION LEDGER`}
          </p>
          <h2 style={{
            fontFamily: "'Orbitron',monospace",
            fontSize: "clamp(1.1rem,2.5vw,1.4rem)",
            fontWeight: 900,
            letterSpacing: "0.1em",
            color: "#67e8f9",
            textTransform: "uppercase",
            lineHeight: 1.2,
            margin: 0,
          }}>
            Transaction History
          </h2>
          <p style={{
            fontFamily: "'Share Tech Mono',monospace",
            fontSize: "10px",
            letterSpacing: "0.1em",
            color: "rgba(255,255,255,0.25)",
            marginTop: "2px",
          }}>
            Pulled directly from the backend transaction store.
          </p>
        </div>

        {/* Error state */}
        {error ? (
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              border: "1px solid rgba(255,45,120,0.30)",
              borderLeft: "2px solid #ff2d78",
              background: "#0a0a0f",
              padding: "12px 16px",
              borderRadius: "4px",
              marginBottom: "16px",
            }}
          >
            {corners("rose")}
            <p style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "10px",
              letterSpacing: "0.2em",
              color: "#ff2d78",
              textTransform: "uppercase",
              marginBottom: "2px",
            }}>
              ✕ UPLINK FAILURE
            </p>
            <p style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "11px",
              color: "rgba(255,100,130,0.70)",
            }}>
              Unable to load transactions.
            </p>
          </div>
        ) : null}

        {/* Loading state */}
        {isLoading && !data ? (
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"48px 0" }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"16px" }}>
              <div style={{ position:"relative", width:"48px", height:"48px", flexShrink:0 }}>
                <div style={{
                  position: "absolute", inset: 0,
                  border: "1px solid rgba(0,255,242,0.30)",
                  borderRadius: "2px",
                  animation: "spin 3s linear infinite",
                }} />
                <div style={{
                  position: "absolute", inset: "8px",
                  border: "1px solid rgba(0,255,242,0.50)",
                  borderRadius: "2px",
                  animation: "spinReverse 2s linear infinite",
                }} />
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ fontFamily:"'Orbitron',monospace", fontSize:"9px", color:"rgba(0,255,242,0.80)" }}>⧭</span>
                </div>
              </div>
              <p style={{
                fontFamily: "'Orbitron',monospace",
                fontSize: "10px",
                letterSpacing: "0.3em",
                color: "rgba(0,255,242,0.80)",
                textTransform: "uppercase",
              }}>
                Loading transactions...
              </p>
            </div>
          </div>
        ) : null}

        {/* Table */}
        {data ? <TransactionTable transactions={transactions} /> : null}

        {/* Pagination */}
        {data ? (
          <div
            style={{
              position: "relative",
              marginTop: "16px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              border: "1px solid rgba(0,255,242,0.10)",
              background: "#0a0a0f",
              padding: "12px 16px",
              borderRadius: "4px",
            }}
          >
            {corners("cyan")}

            {/* Prev button */}
            <PaginationBtn
              onClick={() => setPage((c) => Math.max(1, c - 1))}
              disabled={page === 1}
              label="← Previous"
            />

            {/* Page info */}
            <span style={{
              fontFamily: "'Share Tech Mono',monospace",
              fontSize: "10px",
              letterSpacing: "0.15em",
              color: "rgba(0,255,242,0.40)",
              textTransform: "uppercase",
              textAlign: "center",
            }}>
              Page{" "}
              <span style={{ color:"#67e8f9", fontWeight:700 }}>{data.page}</span>
              {" / "}
              <span style={{ color:"#67e8f9", fontWeight:700 }}>{totalPages}</span>
              <span style={{ margin:"0 8px", color:"rgba(0,255,242,0.20)" }}>│</span>
              <span style={{ color:"rgba(255,255,255,0.30)" }}>{data.total}</span>
              {" transactions"}
            </span>

            {/* Next button */}
            <PaginationBtn
              onClick={() => setPage((c) => c + 1)}
              disabled={page >= totalPages}
              label="Next →"
            />
          </div>
        ) : null}
      </section>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function PaginationBtn({
  onClick,
  disabled,
  label,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Share Tech Mono',monospace",
        fontSize: "10px",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        border: hovered && !disabled
          ? "1px solid rgba(0,255,242,0.40)"
          : "1px solid rgba(0,255,242,0.20)",
        background: hovered && !disabled
          ? "rgba(0,255,242,0.10)"
          : "rgba(0,255,242,0.05)",
        color: hovered && !disabled
          ? "#67e8f9"
          : "rgba(0,255,242,0.70)",
        padding: "8px 16px",
        borderRadius: "2px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.30 : 1,
        whiteSpace: "nowrap",
        transition: "border-color 0.2s ease, background 0.2s ease, color 0.2s ease",
      }}
    >
      {label}
    </button>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function corners(color: "cyan" | "rose") {
  const c = color === "cyan" ? "rgba(0,255,242,0.30)" : "rgba(255,45,120,0.40)";
  const base: React.CSSProperties = { position:"absolute", width:"12px", height:"12px", pointerEvents:"none" };
  return (
    <>
      <span style={{ ...base, top:0,    left:0,  borderTop:`1px solid ${c}`,    borderLeft:`1px solid ${c}` }} />
      <span style={{ ...base, top:0,    right:0, borderTop:`1px solid ${c}`,    borderRight:`1px solid ${c}` }} />
      <span style={{ ...base, bottom:0, left:0,  borderBottom:`1px solid ${c}`, borderLeft:`1px solid ${c}` }} />
      <span style={{ ...base, bottom:0, right:0, borderBottom:`1px solid ${c}`, borderRight:`1px solid ${c}` }} />
    </>
  );
}

// ── Shared styles — keyframes only ────────────────────────────────────────────
const sharedStyles = `
  @keyframes spin        { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes spinReverse { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
`;