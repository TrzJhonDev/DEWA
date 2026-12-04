import { ImageResponse } from "next/og";
import { demoContent as c } from "@/invitation/content.example";

// Tarjeta que aparece al pegar el enlace en WhatsApp, Facebook, etc. (1200 × 630).
// Se genera al compilar a partir del contenido: cambia sola si cambian el nombre o la fecha.
export const alt = `Invitación a los XV años de ${c.honoree.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const date = new Intl.DateTimeFormat("es", { dateStyle: "long", timeZone: c.timezone }).format(new Date(c.date));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 40%, #1d2552 0%, #0b1026 70%)",
          color: "#F4EFE6",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 1120,
            height: 550,
            border: "2px solid rgba(201, 162, 75, 0.6)",
            borderRadius: 24,
          }}
        >
          <div style={{ fontSize: 34, letterSpacing: 14, color: "#C9A24B" }}>MIS XV AÑOS</div>
          <div style={{ fontSize: c.honoree.name.length > 12 ? 96 : 140, fontStyle: "italic", marginTop: 12 }}>
            {c.honoree.name}
          </div>
          <div style={{ width: 120, height: 2, background: "#C9A24B", margin: "28px 0" }} />
          <div style={{ fontSize: 34, opacity: 0.85 }}>{date}</div>
          <div style={{ fontSize: 26, opacity: 0.6, marginTop: 36 }}>Toca para abrir tu invitación</div>
        </div>
      </div>
    ),
    size,
  );
}
