/**
 * Shared JSX for generated brand images (Open Graph card, logo PNG, Apple icon).
 * Uses only inline styles supported by next/og (Satori).
 */

export function BrandMark({ size, background = "#061429" }: { size: number; background?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill={background} />
      <circle cx="16" cy="16" r="9" fill="none" stroke="#ffffff" strokeWidth="3.8" strokeDasharray="44.6 11.95" />
      <circle cx="23.5" cy="10.2" r="2.6" fill="#1fa8a6" />
    </svg>
  );
}

export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#061429",
        backgroundImage:
          "radial-gradient(circle at 85% 10%, rgba(31,168,166,0.28), transparent 45%), linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        padding: "72px 80px",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <BrandMark size={64} background="transparent" />
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 8 }}>OPERZAA</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Get Found. Get Chosen. Grow.</div>
        <div style={{ marginTop: 28, fontSize: 30, color: "#b6c3d6", lineHeight: 1.35, maxWidth: 940 }}>
          Visibility, growth and operations for ambitious businesses, powered by people, technology and AI.
        </div>
      </div>
      <div style={{ display: "flex", gap: 14, fontSize: 22, color: "#74cfcb", letterSpacing: 3, textTransform: "uppercase" }}>
        The operating engine behind growing businesses
      </div>
    </div>
  );
}
