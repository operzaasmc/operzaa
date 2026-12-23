"use client";

import { useEffect } from "react";

/**
 * Last-resort fallback when the root layout itself fails. It replaces the whole
 * document, so it uses inline styles rather than relying on the site's CSS.
 */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background: "#061429",
          color: "#e2e8f0",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <title>Something went wrong | OPERZAA</title>
        <meta name="robots" content="noindex" />
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "48px 24px" }}>
          <p style={{ letterSpacing: "0.3em", fontWeight: 700, color: "#fff", margin: 0 }}>OPERZAA</p>
          <h1 style={{ fontSize: 36, lineHeight: 1.15, color: "#fff", margin: "32px 0 0" }}>This page didn&apos;t load properly.</h1>
          <p style={{ fontSize: 18, lineHeight: 1.6, margin: "20px 0 0" }}>
            It&apos;s a problem on our side, not something you did. Please try again, or go back to the home page.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{
                height: 48,
                padding: "0 24px",
                border: 0,
                borderRadius: 8,
                background: "#1fa8a6",
                color: "#061429",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* A plain link (full page load), not client navigation: the app shell is what failed. */}
            <a
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                height: 48,
                padding: "0 24px",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 8,
                color: "#fff",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Back to home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
