import { ImageResponse } from "next/og";

// Tarjeta al compartir la landing (1200 × 630). La demo tiene la suya en demo/opengraph-image.tsx.
export const alt = "DEWA · Invitaciones que se abren como una película";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 40%, #1d2552 0%, #0b1026 70%)",
          color: "#F4EFE6",
        }}
      >
        <div style={{ fontSize: 40, letterSpacing: 24, color: "#C9A24B" }}>DEWA</div>
        <div style={{ fontSize: 84, textAlign: "center", maxWidth: 1000, lineHeight: 1.05, marginTop: 28 }}>
          Invitaciones que se abren como una película
        </div>
        <div style={{ width: 120, height: 2, background: "#C9A24B", margin: "36px 0" }} />
        <div style={{ fontSize: 32, opacity: 0.8 }}>Sobre en 3D · música · confirmación por WhatsApp</div>
      </div>
    ),
    size,
  );
}
