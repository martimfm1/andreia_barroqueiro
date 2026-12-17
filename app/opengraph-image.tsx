import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Andreia Barroqueiro — Cabeleireiro e Estética em Caldas de São Jorge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "66px 78px",
          background: "#FFFEFC",
          color: "#1D1A15",
          border: "18px solid #EBD58B",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, letterSpacing: 5 }}>
          <span>ANDREIA BARROQUEIRO</span>
          <span style={{ color: "#A77D2B" }}>AB</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 27, letterSpacing: 7, color: "#A77D2B" }}>CUIDADO · BELEZA · DETALHE</div>
          <div style={{ fontSize: 76, lineHeight: 1.08, maxWidth: 950 }}>Cabeleireiro e Estética</div>
          <div style={{ fontSize: 38, fontStyle: "italic", color: "#574A28" }}>A beleza tem a tua assinatura.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Arial, sans-serif", fontSize: 22, letterSpacing: 3 }}>
          <span>CALDAS DE SÃO JORGE</span>
          <span>SANTA MARIA DA FEIRA · PORTUGAL</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
