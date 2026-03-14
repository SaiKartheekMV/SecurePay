import Link from "next/link";
import { APP_CONFIG } from "./config";

const highlights = [
  {
    code: "01",
    tag: "Real-Time Scoring",
    desc: "Live transaction scoring through the backend and AI engine",
    modifier: "home-feature-card--cyan",
  },
  {
    code: "02",
    tag: "Alert Workflow",
    desc: "Alert workflow with acknowledgement and triage support",
    modifier: "home-feature-card--violet",
  },
  {
    code: "03",
    tag: "Explainable AI",
    desc: "Risk charts and model-quality metrics from real API data",
    modifier: "home-feature-card--rose",
  },
];

export default function Home() {
  return (
    <div className="home-root">

      {/* ── Hero ── */}
      <section className="home-hero cp-scanlines">
        <div className="cp-topbar home-hero__topbar" />

        {/* Corner brackets */}
        <span className="home-hero__corner home-hero__corner--tl" />
        <span className="home-hero__corner home-hero__corner--tr" />
        <span className="home-hero__corner home-hero__corner--bl" />
        <span className="home-hero__corner home-hero__corner--br" />

        {/* Grid overlay */}
        <div className="home-hero__grid" />

        {/* Ambient glows */}
        <div className="home-hero__glow home-hero__glow--cyan" />
        <div className="home-hero__glow home-hero__glow--rose" />

        {/* Floating hex glyph */}
        <div className="home-hero__hex cp-orb cp-float-lg" aria-hidden>
          {`\u29ed`}
        </div>

        {/* Content */}
        <div className="home-hero__content">

          {/* Eyebrow */}
          <div className="home-hero__eyebrow">
            <span className="home-hero__eyebrow-label">
              {`// AI FRAUD PLATFORM`}
            </span>
            <div className="home-hero__live-badge">
              <span className="home-hero__live-dot cp-blink" />
              <span className="home-hero__live-text">Live</span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="home-hero__headline">
            <span className="home-hero__headline-name">
              {APP_CONFIG.APP_NAME}
            </span>
            <span className="home-hero__headline-sub1">
              makes fraud detection
            </span>
            <span className="home-hero__headline-sub2">
              visible, actionable &amp; explainable.
            </span>
          </h1>

          {/* Body */}
          <p className="home-hero__body">
            Wired to a real backend and AI engine. Monitor alerts, inspect SHAP
            risk scores, and submit live transactions through the XGBoost +
            IsolationForest + Autoencoder ensemble.
          </p>

          {/* CTAs */}
          <div className="home-hero__ctas">
            <Link href="/dashboard" className="cp-btn cp-btn-primary">
              {`\u29ed Open Dashboard`}
            </Link>
            <Link href="/transactions" className="cp-btn cp-btn-secondary">
              {`\u29ed Run Transaction Test`}
            </Link>
          </div>
        </div>
      </section>

      {/* ── Feature Cards ── */}
      <section className="home-features">
        {highlights.map((item) => (
          <div
            key={item.code}
            className={`home-feature-card ${item.modifier}`}
          >
            {/* Corner brackets */}
            <span className="home-feature-card__corner home-feature-card__corner--tl" />
            <span className="home-feature-card__corner home-feature-card__corner--tr" />
            <span className="home-feature-card__corner home-feature-card__corner--bl" />
            <span className="home-feature-card__corner home-feature-card__corner--br" />

            <div className="home-feature-card__inner">
              {/* Header row */}
              <div className="home-feature-card__header">
                <span className="home-feature-card__code">{item.code}</span>
                <div className="home-feature-card__divider" />
                <span className="home-feature-card__tag">{item.tag}</span>
              </div>
              {/* Description */}
              <p className="home-feature-card__desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ── Footer note ── */}
      <div className="home-footnote">
        <p className="home-footnote__left">
          {`SYS:BLOCKSMITHS-ENGINE \u00a0`}
          <span className="cp-blink">{`\u2588`}</span>
        </p>
        <p className="home-footnote__right">
          XGB + ISOFOREST + AUTOENCODER
        </p>
      </div>

    </div>
  );
}