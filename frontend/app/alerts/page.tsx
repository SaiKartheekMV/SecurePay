"use client";

import { useEffect, useRef, useState } from "react";
import useSWR from "swr";

import AlertTable from "../components/AlertTable";
import { APP_CONFIG } from "../config";
import { getAlerts } from "../lib/api";
import type { AlertRecord } from "../types";

export default function AlertsPage() {
  const [newAlertMessage, setNewAlertMessage] = useState<string | null>(null);
  const seenAlertIds = useRef<Set<string>>(new Set());

  const { data = [], error, mutate, isLoading } = useSWR(
    "/alerts",
    () => getAlerts().then((response) => response.data),
    {
      refreshInterval: APP_CONFIG.ALERTS_POLL_INTERVAL,
      revalidateOnFocus: false,
    },
  );

  useEffect(() => {
    if (!data.length) return;
    const unseen = data.filter((alert) => !seenAlertIds.current.has(alert.alert_id));
    data.forEach((alert) => seenAlertIds.current.add(alert.alert_id));
    if (unseen.length > 0) {
      const newest = unseen[0];
      setNewAlertMessage(newest.message);
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("New fraud alert", { body: newest.message });
      }
    }
  }, [data]);

  const requestNotifications = async () => {
    if ("Notification" in window && Notification.permission === "default") {
      await Notification.requestPermission();
    }
  };

  const criticalCount = data.filter(
    (a: AlertRecord) => a.severity === "CRITICAL" || a.risk_score >= 86,
  ).length;
  const highCount = data.filter((a: AlertRecord) => a.severity === "HIGH").length;
  const openCount = data.filter((a: AlertRecord) => a.status === "OPEN").length;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>

      {/* ── Header ── */}
      <div className="alerts-header">
        <div className="cp-topbar" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
        <div style={{ position: "relative", zIndex: 1, display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>

          {/* Title block */}
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 6 }}>
              <h1 className="cp-orb" style={{ fontSize: "1.6rem", fontWeight: 900, color: "var(--cyan)", letterSpacing: "0.15em", textTransform: "uppercase", textShadow: "0 0 20px rgba(0,255,242,0.4)", lineHeight: 1.2 }}>
                Alert Queue
              </h1>
              <span className="cp-badge-live">Live</span>
            </div>
            <p className="cp-mono" style={{ fontSize: "0.7rem", color: "rgba(0,255,242,0.6)", letterSpacing: "0.18em", marginTop: 2 }}>
              {`SURVEILLANCE ACTIVE \u00a0`}
              <span className="cp-blink" style={{ color: "var(--rose)" }}>{`\u2588`}</span>
              {`\u00a0 POLL: ${APP_CONFIG.ALERTS_POLL_INTERVAL / 1000}S \u00a0|\u00a0 SYS: BLOCKSMITHS-FRAUD-ENGINE`}
            </p>
          </div>

          {/* Notify button */}
          <button
            type="button"
            onClick={requestNotifications}
            className="cp-mono"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--cyan)",
              background: "transparent",
              border: "1px solid rgba(0,255,242,0.25)",
              padding: "8px 18px",
              cursor: "pointer",
              clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
              whiteSpace: "nowrap",
              flexShrink: 0,
              transition: "all 0.2s",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,255,242,0.08)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,255,242,0.6)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,255,242,0.25)";
            }}
          >
            {`\u29ed Enable Notifications`}
          </button>
        </div>
      </div>

      {/* ── Stats Row ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        gap: 1,
        background: "rgba(0,255,242,0.06)",
        border: "1px solid rgba(0,255,242,0.10)",
        borderRadius: 4,
        overflow: "hidden",
      }}>
        {[
          { label: "Total Alerts", value: data.length,    color: "var(--cyan)" },
          { label: "Critical",     value: criticalCount,  color: criticalCount > 0 ? "var(--rose)" : "var(--cyan)" },
          { label: "High Risk",    value: highCount,      color: highCount > 0 ? "var(--warning)" : "var(--cyan)" },
          { label: "Open",         value: openCount,      color: "var(--cyan)" },
        ].map((stat) => (
          <div key={stat.label} style={{ padding: "12px 16px", background: "var(--background-alt)", textAlign: "center" }}>
            <div className="cp-mono" style={{ fontSize: "0.58rem", color: "rgba(255,255,255,0.28)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>
              {stat.label}
            </div>
            <div className="cp-orb" style={{ fontSize: "1rem", fontWeight: 700, color: stat.color, lineHeight: 1.2 }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* ── New Alert Banner ── */}
      {newAlertMessage && (
        <div style={{
          position: "relative",
          background: "var(--background-alt)",
          border: "1px solid rgba(255,187,0,0.25)",
          borderLeft: "3px solid var(--warning)",
          padding: "10px 16px",
          borderRadius: 2,
        }}>
          <div className="cp-orb" style={{ fontSize: "0.6rem", color: "var(--warning)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            LATEST INTERCEPT
          </div>
          <div className="cp-mono" style={{ fontSize: "0.75rem", color: "rgba(255,170,0,0.8)", letterSpacing: "0.05em", marginTop: 4, wordBreak: "break-word" }}>
            {newAlertMessage}
          </div>
        </div>
      )}

      {/* ── Error State ── */}
      {error && (
        <div style={{
          background: "var(--background-alt)",
          border: "1px solid rgba(255,45,120,0.25)",
          borderLeft: "3px solid var(--rose)",
          padding: "12px 16px",
          borderRadius: 2,
        }}>
          <div className="cp-mono" style={{ fontSize: "0.75rem", color: "rgba(255,45,120,0.8)", letterSpacing: "0.1em" }}>
            {`\u2715 UPLINK FAILURE \u2014 UNABLE TO RETRIEVE ALERT STREAM`}
          </div>
        </div>
      )}

      {/* ── Loading State ── */}
      {isLoading && data.length === 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: 32, justifyContent: "center" }}>
          <div className="alerts-loading-bar" />
          <span className="cp-mono" style={{ fontSize: "0.7rem", color: "rgba(0,255,242,0.55)", letterSpacing: "0.2em", whiteSpace: "nowrap" }}>
            INITIALIZING ALERT FEED...
          </span>
        </div>
      )}

      {/* ── Alert Table ── */}
      <div style={{
        position: "relative",
        background: "var(--background-alt)",
        border: "1px solid rgba(0,255,242,0.10)",
        borderRadius: 4,
        overflow: "hidden",
      }}>
        {/* Top highlight line */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(0,255,242,0.25),transparent)" }} />

        {/* Corner brackets */}
        {[
          { top: 0,    left: 0,     borderWidth: "1px 0 0 1px" },
          { top: 0,    right: 0,    borderWidth: "1px 1px 0 0" },
          { bottom: 0, left: 0,     borderWidth: "0 0 1px 1px" },
          { bottom: 0, right: 0,    borderWidth: "0 1px 1px 0" },
        ].map((pos, i) => (
          <span key={i} style={{ position: "absolute", width: 10, height: 10, borderColor: "rgba(0,255,242,0.50)", borderStyle: "solid", zIndex: 2, ...pos }} />
        ))}

        <AlertTable alerts={data as AlertRecord[]} onChange={() => mutate()} />
      </div>

    </div>
  );
}