"use client";

import { useState } from "react";
import { createTransaction, type TransactionCreatePayload } from "../lib/api";

const initialForm: TransactionCreatePayload = {
  transaction_id: "",
  user_id: "",
  amount: 0,
  txn_type: "PAYMENT",
  merchant: "",
  location: "",
  device_id: "",
  balance_before: 0,
  balance_after: 0,
  dest_id: "",
  dest_balance_before: 0,
  dest_balance_after: 0,
  hour: 12,
  pca_features: {},
};

const numericFields = new Set([
  "amount",
  "balance_before",
  "balance_after",
  "dest_balance_before",
  "dest_balance_after",
  "hour",
]);

export default function TransactionForm({ onSuccess }: { onSuccess?: () => void }) {
  const [form, setForm] = useState<TransactionCreatePayload>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: numericFields.has(name) ? Number(value) : value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const response = await createTransaction(form);
      setSuccess(
        `Transaction ${response.data.transaction_id} scored ${response.data.risk_tier} (${response.data.risk_score}).`,
      );
      setForm({ ...initialForm, user_id: form.user_id });
      onSuccess?.();
    } catch (err: unknown) {
      const e = err as { response?: { data?: { detail?: string } }; message?: string };
      setError(e?.response?.data?.detail ?? e?.message ?? "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @keyframes cp-scan {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
        @keyframes cp-pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.25; }
        }
        .txn-input {
          width: 100%;
          background: rgba(0, 255, 242, 0.03);
          border: 1px solid rgba(0, 255, 242, 0.12);
          color: rgba(255, 255, 255, 0.75);
          font-family: 'Share Tech Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.08em;
          padding: 8px 12px;
          outline: none;
          border-radius: 2px;
          box-sizing: border-box;
          min-width: 0;
          transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
          -webkit-appearance: none;
          appearance: none;
        }
        .txn-input::placeholder {
          color: rgba(0, 255, 242, 0.2);
          letter-spacing: 0.1em;
        }
        .txn-input:focus {
          border-color: rgba(0, 255, 242, 0.45);
          background: rgba(0, 255, 242, 0.06);
          box-shadow: 0 0 0 1px rgba(0, 255, 242, 0.12), 0 0 12px rgba(0, 255, 242, 0.06);
        }
        .txn-input option {
          background: #0a0a0f;
          color: rgba(255, 255, 255, 0.75);
        }
        .txn-submit {
          font-family: 'Orbitron', monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #07070d;
          background: #00fff2;
          border: none;
          padding: 12px 32px;
          cursor: pointer;
          clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%);
          transition: background 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .txn-submit:hover:not(:disabled) {
          background: #7ffcf8;
          box-shadow: 0 0 24px rgba(0, 255, 242, 0.35);
        }
        .txn-submit:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .txn-blink {
          animation: cp-pulse 1.5s ease-in-out infinite;
        }
        .txn-topbar {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #00fff2, #ff2d78, #00fff2, transparent);
          background-size: 200% 100%;
          animation: cp-scan 4s linear infinite;
        }
        .txn-form-grid {
          display: grid;
          gap: 12px;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        @media (min-width: 1024px) {
          .txn-form-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }
        .txn-corner-tl {
          position: absolute; top: 0; left: 0;
          width: 12px; height: 12px;
          border-top: 1px solid rgba(0,255,242,0.40);
          border-left: 1px solid rgba(0,255,242,0.40);
          pointer-events: none;
        }
        .txn-corner-tr {
          position: absolute; top: 0; right: 0;
          width: 12px; height: 12px;
          border-top: 1px solid rgba(0,255,242,0.40);
          border-right: 1px solid rgba(0,255,242,0.40);
          pointer-events: none;
        }
        .txn-corner-bl {
          position: absolute; bottom: 0; left: 0;
          width: 12px; height: 12px;
          border-bottom: 1px solid rgba(0,255,242,0.40);
          border-left: 1px solid rgba(0,255,242,0.40);
          pointer-events: none;
        }
        .txn-corner-br {
          position: absolute; bottom: 0; right: 0;
          width: 12px; height: 12px;
          border-bottom: 1px solid rgba(0,255,242,0.40);
          border-right: 1px solid rgba(0,255,242,0.40);
          pointer-events: none;
        }
      `}</style>

      <form
        onSubmit={handleSubmit}
        style={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
          border: "1px solid rgba(0, 255, 242, 0.12)",
          background: "#0a0a0f",
          padding: "24px",
          borderRadius: "4px",
          transition: "border-color 0.25s ease",
        }}
        onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(0,255,242,0.22)")}
        onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(0,255,242,0.12)")}
      >
        {/* Animated top bar */}
        <div className="txn-topbar" />

        {/* Corner brackets */}
        <span className="txn-corner-tl" />
        <span className="txn-corner-tr" />
        <span className="txn-corner-bl" />
        <span className="txn-corner-br" />

        {/* Grid overlay */}
        <div
          style={{
            pointerEvents: "none",
            position: "absolute",
            inset: 0,
            opacity: 0.02,
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 23px, #00fff2 24px)",
          }}
        />

        {/* Header */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.35em",
                color: "rgba(0,255,242,0.40)",
                textTransform: "uppercase",
                marginBottom: "4px",
              }}
            >
              {`// LIVE SCORING INTERFACE`}
            </p>
            <h2
              style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: "15px",
                fontWeight: 900,
                letterSpacing: "0.15em",
                color: "#67e8f9",
                textTransform: "uppercase",
                lineHeight: 1.2,
                margin: 0,
              }}
            >
              Run Live Transaction Check
            </h2>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.28)",
                marginTop: "4px",
              }}
            >
              Submit payload to backend + fraud engine
            </p>
          </div>

          <div
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "9px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(0,255,242,0.50)",
              border: "1px solid rgba(0,255,242,0.15)",
              background: "rgba(0,255,242,0.05)",
              padding: "6px 12px",
              borderRadius: "2px",
              flexShrink: 0,
              whiteSpace: "nowrap",
            }}
          >
            POST /transactions/
          </div>
        </div>

        {/* Section 01 */}
        <SectionLabel code="01" label="Transaction Identity" />
        <div className="txn-form-grid" style={{ position: "relative", zIndex: 10, marginBottom: "8px" }}>
          <Field label="Transaction ID" required>
            <input name="transaction_id" value={form.transaction_id} onChange={handleChange} required placeholder="txn-live-001" className="txn-input" />
          </Field>
          <Field label="User ID" required>
            <input name="user_id" value={form.user_id} onChange={handleChange} required placeholder="user-001" className="txn-input" />
          </Field>
          <Field label="Amount (USD)" required>
            <input name="amount" type="number" min="0" step="0.01" value={form.amount} onChange={handleChange} required className="txn-input" />
          </Field>
          <Field label="Transaction Type">
            <select name="txn_type" value={form.txn_type} onChange={handleChange} className="txn-input">
              <option value="PAYMENT">PAYMENT</option>
              <option value="TRANSFER">TRANSFER</option>
              <option value="CASH_OUT">CASH_OUT</option>
              <option value="CASH_IN">CASH_IN</option>
            </select>
          </Field>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid rgba(0,255,242,0.06)", margin: "12px 0" }} />

        {/* Section 02 */}
        <SectionLabel code="02" label="Transaction Context" />
        <div className="txn-form-grid" style={{ position: "relative", zIndex: 10, marginBottom: "8px" }}>
          <Field label="Merchant">
            <input name="merchant" value={form.merchant} onChange={handleChange} placeholder="Demo Bank" className="txn-input" />
          </Field>
          <Field label="Location">
            <input name="location" value={form.location} onChange={handleChange} placeholder="Chennai" className="txn-input" />
          </Field>
          <Field label="Device ID">
            <input name="device_id" value={form.device_id} onChange={handleChange} placeholder="device-001" className="txn-input" />
          </Field>
          <Field label="Hour (0-23)">
            <input name="hour" type="number" min="0" max="23" value={form.hour} onChange={handleChange} className="txn-input" />
          </Field>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid rgba(0,255,242,0.06)", margin: "12px 0" }} />

        {/* Section 03 */}
        <SectionLabel code="03" label="Balance Vectors" />
        <div className="txn-form-grid" style={{ position: "relative", zIndex: 10, marginBottom: "8px" }}>
          <Field label="Balance Before">
            <input name="balance_before" type="number" step="0.01" value={form.balance_before} onChange={handleChange} className="txn-input" />
          </Field>
          <Field label="Balance After">
            <input name="balance_after" type="number" step="0.01" value={form.balance_after} onChange={handleChange} className="txn-input" />
          </Field>
          <Field label="Destination ID">
            <input name="dest_id" value={form.dest_id} onChange={handleChange} placeholder="dest-001" className="txn-input" />
          </Field>
          <Field label="Dest. Balance Before">
            <input name="dest_balance_before" type="number" step="0.01" value={form.dest_balance_before} onChange={handleChange} className="txn-input" />
          </Field>
          <Field label="Dest. Balance After">
            <input name="dest_balance_after" type="number" step="0.01" value={form.dest_balance_after} onChange={handleChange} className="txn-input" />
          </Field>
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              position: "relative",
              zIndex: 10,
              marginTop: "16px",
              border: "1px solid rgba(255,45,120,0.30)",
              borderLeft: "2px solid #ff2d78",
              background: "rgba(255,45,120,0.05)",
              padding: "12px 16px",
              borderRadius: "2px",
            }}
          >
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: "#ff2d78",
                textTransform: "uppercase",
                marginBottom: "4px",
              }}
            >
              SUBMISSION ERROR
            </p>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "11px",
                color: "rgba(255,100,140,0.75)",
              }}
            >
              {error}
            </p>
          </div>
        )}

        {/* Success */}
        {success && (
          <div
            style={{
              position: "relative",
              zIndex: 10,
              marginTop: "16px",
              border: "1px solid rgba(0,255,136,0.25)",
              borderLeft: "2px solid #00ff88",
              background: "rgba(0,255,136,0.04)",
              padding: "12px 16px",
              borderRadius: "2px",
            }}
          >
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: "#00ff88",
                textTransform: "uppercase",
                marginBottom: "4px",
              }}
            >
              SCORE RETURNED
            </p>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "11px",
                color: "rgba(0,255,136,0.70)",
              }}
            >
              {success}
            </p>
          </div>
        )}

        {/* Submit row */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            marginTop: "20px",
            paddingTop: "16px",
            borderTop: "1px solid rgba(0,255,242,0.10)",
            flexWrap: "wrap",
          }}
        >
          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "9px",
              letterSpacing: "0.15em",
              color: "rgba(0,255,242,0.25)",
              textTransform: "uppercase",
              minWidth: 0,
            }}
          >
            ENGINE: XGB + ISOFOREST + AUTOENCODER{" "}
            <span className="txn-blink">█</span>
          </p>
          <button type="submit" disabled={loading} className="txn-submit">
            {loading ? <span className="txn-blink">SCORING...</span> : "⧭ Score Transaction"}
          </button>
        </div>
      </form>
    </>
  );
}

function SectionLabel({ code, label }: { code: string; label: string }) {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginBottom: "12px",
        minWidth: 0,
      }}
    >
      <span
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "9px",
          letterSpacing: "0.2em",
          color: "rgba(0,255,242,0.30)",
          textTransform: "uppercase",
          flexShrink: 0,
        }}
      >
        {code}
      </span>
      <div style={{ height: "1px", flex: 1, minWidth: 0, background: "rgba(0,255,242,0.08)" }} />
      <span
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "9px",
          letterSpacing: "0.25em",
          color: "rgba(0,255,242,0.35)",
          textTransform: "uppercase",
          flexShrink: 0,
        }}
      >
        {label}
      </span>
    </div>
  );
}

function Field({
  label,
  children,
  required = false,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
      <span
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "10px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.35)",
          lineHeight: 1.3,
          display: "block",
          marginBottom: "6px",
        }}
      >
        {label}
        {required && (
          <span style={{ color: "#ff2d78", marginLeft: "4px" }}>*</span>
        )}
      </span>
      {children}
    </label>
  );
}