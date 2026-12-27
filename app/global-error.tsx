"use client";

import { useEffect } from "react";

type GlobalErrorProps = {
  error: Error & { digest?: string };
};

/**
 * Last resort when the root layout itself crashes. It replaces the whole
 * document, so it uses inline styles and no shared components, and a full
 * page load is the safest way to recover.
 */
export default function GlobalError({ error }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeContent: "center",
          gap: 16,
          padding: 24,
          background: "#faf7f4",
          color: "#1f1a17",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <title>Rocky.C - Something went wrong</title>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 700 }}>
          Something went wrong
        </h1>
        <p style={{ margin: 0 }}>The site hit an unexpected problem.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            justifySelf: "start",
            minHeight: 48,
            padding: "0 24px",
            border: 0,
            borderRadius: 24,
            background: "#8d6e63",
            color: "#ffffff",
            font: "inherit",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reload the page
        </button>
      </body>
    </html>
  );
}
