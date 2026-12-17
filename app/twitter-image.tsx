import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Andreia Barroqueiro — Cabeleireiro e Estética";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "76px",
          background: "#FFFEFC",
          color: "#1D1A15",
          border: "18px solid #EBD58B",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 25, letterSpacing: 6, color: "#A77D2B", marginBottom: 30 }}>ANDREIA BARROQUEIRO</div>
        <div style={{ fontSize: 80, lineHeight: 1.08 }}>Cabeleireiro e Estética</div>
        <div style={{ fontSize: 39, fontStyle: "italic", color: "#574A28", marginTop: 24 }}>A beleza tem a tua assinatura.</div>
        <div style={{ fontSize: 24, letterSpacing: 4, marginTop: 58, fontFamily: "Arial, sans-serif" }}>CALDAS DE SÃO JORGE · PORTUGAL</div>
      </div>
    ),
    { ...size },
  );
}
