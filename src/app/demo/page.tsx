import { demoContent as c } from "@/invitation/content.example";
import { SmoothScroll } from "@/invitation/motion/SmoothScroll";
import "@/invitation/themes/midnight-butterflies/theme.css";
import { MotionCheck } from "./MotionCheck";

// Muestra provisional del tema (Paso 1.3) y del scroll suave (Paso 1.4).
// En el Paso 1.12 se reemplaza por <Invitation />.
export default function DemoPage() {
  const dateLabel = new Intl.DateTimeFormat("es", { dateStyle: "full", timeZone: c.timezone }).format(
    new Date(c.date),
  );

  return (
    <SmoothScroll>
      <main className={`theme-${c.themeId}`}>
        <section className="scene text-center">
          <div>
            <p className="tracking-[0.4em] uppercase text-accent">Mis XV años</p>
            <h1 className="font-display text-hero leading-none">{c.honoree.name}</h1>
            <p className="mx-auto mt-6 max-w-sm font-serif text-body italic">{c.honoree.phrase}</p>
            <p className="mt-8 tracking-widest first-letter:uppercase">{dateLabel}</p>
          </div>
        </section>

        <section className="scene">
          <div className="w-full max-w-md rounded-3xl border border-ink/15 bg-surface-2 p-8 text-center">
            <p className="tracking-[0.3em] uppercase text-accent">Tokens del tema</p>
            <h2 className="mt-3 font-serif text-title">Mariposas de Medianoche</h2>
            <ul className="mt-6 grid grid-cols-5 gap-3 text-xs">
              {(["bg", "bg-2", "ink", "accent", "soft"] as const).map((token) => (
                <li key={token}>
                  <span
                    className="mx-auto block size-10 rounded-full border border-ink/20"
                    style={{ background: `var(--c-${token})` }}
                  />
                  <span className="mt-2 block opacity-70">{token}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-sans text-body">Manrope para textos</p>
            <p className="font-serif text-body">Cormorant Garamond para títulos</p>
            <p className="font-display text-3xl text-soft">Pinyon Script para nombres</p>
          </div>
        </section>

        <MotionCheck />
      </main>
    </SmoothScroll>
  );
}
