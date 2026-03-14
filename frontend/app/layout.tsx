import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "BlockShield AI - Fraud Detection",
  description: "Real-time financial fraud detection dashboard powered by machine learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>

        {/* Global ambient glows */}
        <div aria-hidden className="layout-glows">
          <div className="layout-glow layout-glow--cyan" />
          <div className="layout-glow layout-glow--rose" />
          <div className="layout-glow layout-glow--blue" />
        </div>

        {/* Navbar */}
        <div className="layout-nav">
          <Navbar />
        </div>

        {/* Page content */}
        <main className="layout-main">
          <div className="layout-container">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="layout-footer">
          <p className="layout-footer__left">
            {`BLOCKSHIELD-AI \u00a0// FRAUD DETECTION ENGINE`}
          </p>
          <p className="layout-footer__right">
            XGB + ISOFOREST + AUTOENCODER
          </p>
        </footer>

      </body>
    </html>
  );
}