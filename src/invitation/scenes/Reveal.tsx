'use client';
import { useEffect, useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../motion/gsap';

type Props = {
  name: string;
  phrase: string;
  dateLabel: string;
  /** Pasa a `true` cuando el sobre termina de abrirse: entonces se revela el nombre. */
  play: boolean;
};

/** A partir de cuántas letras el nombre usa el tamaño reducido ("María Fernanda Guadalupe"). */
const LONG_NAME = 12;

/** Escena 2: "Mis XV años" y el nombre apareciendo letra por letra. */
export function Reveal({ name, phrase, dateLabel, play }: Props) {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const shouldPlay = useRef(play);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        SplitText.create('.reveal-name', {
          type: 'words,chars', // words: los nombres largos se parten entre palabras, nunca a media palabra
          mask: 'chars', // cada letra sube desde detrás de una "ventana" invisible
          charsClass: 'char', // su ventana recibe la clase .char-mask (ver estilos del <h1>)
          autoSplit: true, // vuelve a dividir si cambia la fuente o el tamaño de pantalla
          onSplit: (self) => {
            const t = gsap
              .timeline({ paused: !shouldPlay.current })
              .from(self.chars, { yPercent: 150, rotate: 8, stagger: 0.05, duration: 1.1, ease: 'power4.out' })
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
      <div className="max-w-full">
        <p className="reveal-fade tracking-[0.4em] text-accent uppercase">Mis XV años</p>
        <h1
          // La "ventana" de cada letra (.char-mask) se agranda con padding + margen negativo:
          // la letra caligráfica tiene trazos que salen de su caja y sin esto quedarían cortados.
          className={`reveal-name font-display leading-[1.05] text-balance [&_.char-mask]:-mx-[0.35em] [&_.char-mask]:-my-[0.3em] [&_.char-mask]:px-[0.35em] [&_.char-mask]:py-[0.3em] ${
            long ? 'text-[clamp(2.75rem,13vw,6.5rem)]' : 'text-hero'
          }`}
        >
          {name}
        </h1>
        <p className="reveal-fade mx-auto mt-6 max-w-sm font-serif text-body italic">{phrase}</p>
        <p className="reveal-fade mt-8 tracking-widest first-letter:uppercase">{dateLabel}</p>
      </div>
    </section>
  );
}
