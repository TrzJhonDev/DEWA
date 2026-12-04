'use client';
import { useEffect, useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../motion/gsap';
import type { RevealVariant } from '../themes/registry';

type Props = {
  name: string;
  phrase: string;
  dateLabel: string;
  /** Pasa a `true` cuando el sobre termina de abrirse: entonces se revela el nombre. */
  play: boolean;
  /** Animación del nombre según el tema. */
  variant?: RevealVariant;
};

/** A partir de cuántas letras el nombre usa el tamaño reducido ("María Fernanda Guadalupe"). */
const LONG_NAME = 12;

/**
 * Formas de aparecer el nombre, letra por letra (cada tema elige una en themes/registry.ts).
 * Cada letra se mueve dentro de su "ventana" (.char-mask), así que lo que sale de ella no se ve.
 */
const VARIANTS: Record<RevealVariant, (n: number) => gsap.TweenVars> = {
  // Suben desde abajo, con un leve giro.
  rise: () => ({ yPercent: 150, rotate: 8, stagger: 0.05, duration: 1.1, ease: 'power4.out' }),
  // Caen desde arriba y se asientan con un pequeño rebote, como pétalos.
  drop: () => ({ yPercent: -140, rotate: -10, stagger: 0.06, duration: 1.2, ease: 'back.out(1.6)' }),
  // Aparecen desenfocadas y se aclaran, como al enfocar una cámara.
  blur: () => ({ autoAlpha: 0, filter: 'blur(14px)', scale: 1.35, stagger: 0.07, duration: 1.3, ease: 'power2.out' }),
  // Se juntan desde los lados hacia el centro.
  spread: (n) => ({
    autoAlpha: 0,
    x: (i: number) => (i - (n - 1) / 2) * 28,
    stagger: { each: 0.04, from: 'center' },
    duration: 1.2,
    ease: 'expo.out',
  }),
};

const MASKED = new Set<RevealVariant>(['rise', 'drop']);

/** Escena 2: "Mis XV años" y el nombre apareciendo letra por letra. */
export function Reveal({ name, phrase, dateLabel, play, variant = 'rise' }: Props) {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const shouldPlay = useRef(play);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        SplitText.create('.reveal-name', {
          type: 'words,chars', // words: los nombres largos se parten entre palabras, nunca a media palabra
          // rise/drop: cada letra entra desde detrás de una "ventana" invisible. blur/spread no la usan
          // (la ventana recortaría la letra mientras se desenfoca o se desliza de lado).
          mask: MASKED.has(variant) ? 'chars' : undefined,
          charsClass: 'char', // su ventana recibe la clase .char-mask (ver estilos del <h1>)
          autoSplit: true, // vuelve a dividir si cambia la fuente o el tamaño de pantalla
          onSplit: (self) => {
            const t = gsap
              .timeline({ paused: !shouldPlay.current })
              .from(self.chars, VARIANTS[variant](self.chars.length))
              .from('.reveal-fade', { autoAlpha: 0, y: 24, stagger: 0.15, duration: 1, ease: 'power3.out' }, '<0.4');
            tl.current = t;
            return t; // al volver a dividir, GSAP conserva el progreso de la animación
          },
        });
      });
    },
    { scope: root },
  );

  useEffect(() => {
    shouldPlay.current = play;
    if (play) tl.current?.play();
  }, [play]);

  const long = name.length > LONG_NAME;

  return (
    <section ref={root} className="scene text-center">
      {/* Resplandor dorado detrás del nombre */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[min(110vw,44rem)] -translate-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--c-accent)_22%,transparent),transparent_62%)]"
      />
      <div className="max-w-full">
        <p className="reveal-fade eyebrow">Mis XV años</p>
        <h1
          // La "ventana" de cada letra (.char-mask) se agranda con padding + margen negativo:
          // la letra caligráfica tiene trazos que salen de su caja y sin esto quedarían cortados.
          className={`reveal-name honoree-name mt-4 font-display leading-[1.05] text-balance [text-shadow:0_0_40px_color-mix(in_oklab,var(--c-accent)_45%,transparent)] [&_.char-mask]:-mx-[0.35em] [&_.char-mask]:-my-[0.3em] [&_.char-mask]:px-[0.35em] [&_.char-mask]:py-[0.3em] ${
            long ? 'text-[length:calc(var(--name-scale,1)*clamp(2.75rem,13vw,6.5rem))]' : 'text-hero'
          }`}
        >
          {name}
        </h1>
        <p className="reveal-fade mx-auto mt-6 max-w-md font-serif text-[clamp(1.15rem,4.2vw,1.5rem)] leading-snug text-ink/90 italic">
          {phrase}
        </p>
        <div className="reveal-fade mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-accent/40 bg-surface/40 px-5 py-2.5 text-xs tracking-[0.14em] uppercase sm:px-6 sm:text-base sm:tracking-[0.2em]">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          <span>{dateLabel}</span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
        </div>
      </div>
      {/* Invitación a bajar */}
      <div aria-hidden="true" className="reveal-fade float absolute inset-x-0 bottom-[max(2rem,env(safe-area-inset-bottom))] mx-auto w-fit text-accent/80">
        <svg viewBox="0 0 24 36" className="h-9 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1" y="1" width="22" height="34" rx="11" />
          <circle cx="12" cy="10" r="2" fill="currentColor" className="scroll-dot" />
        </svg>
      </div>
    </section>
  );
}
