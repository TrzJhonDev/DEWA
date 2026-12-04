'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { gsap, useGSAP } from '../motion/gsap';
import { useReducedMotion } from '../motion/useReducedMotion';
import type { StoryItem } from '../schema';

/**
 * Escena 4: la sección se fija en pantalla y, al hacer scroll, las fotos se suceden dentro de un marco
 * mientras cambia la frase y avanza una barra de progreso.
 * Con "Reducir movimiento" (o una sola foto) las fotos se muestran una debajo de otra.
 */
export function Story({ items }: { items: StoryItem[] }) {
  const reduced = useReducedMotion();
  if (reduced || items.length < 2) return <StoryStacked items={items} />;
  return <StoryPinned items={items} />;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Ancho del marco: ocupa buena parte del celular, pero nunca más alto que ~56 % de la pantalla. */
const FRAME_W = 'w-[min(76vw,23rem,calc(56svh*0.75))]';
const SIZES = '(min-width: 768px) 23rem, 76vw';

/** Marco con doble filete dorado detrás (decorativo). */
function FrameDeco() {
  return (
    <>
      <div aria-hidden="true" className="absolute -inset-3 -rotate-3 rounded-[2rem] border border-accent/45" />
      <div aria-hidden="true" className="absolute -inset-3 rotate-2 rounded-[2rem] border border-soft/15" />
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--c-accent)_28%,transparent),transparent_65%)]"
      />
    </>
  );
}

function StoryPinned({ items }: { items: StoryItem[] }) {
  const root = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      const photos = gsap.utils.toArray<HTMLElement>('.story-photo');
      const captions = gsap.utils.toArray<HTMLElement>('.story-caption');
      const bars = gsap.utils.toArray<HTMLElement>('.story-bar');

      // Estado inicial: primera foto y su frase; las demás esperan.
      gsap.set(photos.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(captions.slice(1), { autoAlpha: 0, y: 30, filter: 'blur(6px)' });
      gsap.set(bars.slice(1), { scaleX: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: `+=${(items.length - 1) * 90}%`, // casi una pantalla de scroll por foto
          pin: true,
          scrub: 0.8,
        },
      });

      photos.slice(1).forEach((photo, i) => {
        tl.to(photo, { clipPath: 'inset(0% 0% 0% 0%)' })
          .to(photos[i].querySelector('img'), { scale: 1.15, filter: 'brightness(0.6)' }, '<')
          .to('.story-frame', { rotate: i % 2 === 0 ? 1.5 : -1.5 }, '<')
          .to(bars[i + 1], { scaleX: 1 }, '<')
          .to(captions[i], { autoAlpha: 0, y: -30, filter: 'blur(6px)' }, '<')
          .to(captions[i + 1], { autoAlpha: 1, y: 0, filter: 'blur(0px)' }, '<0.35')
          .to({}, { duration: 0.3 }); // pausa breve con la foto completa antes de la siguiente
      });
    },
    { scope: root },
  );

  // Con mouse: el marco se inclina siguiendo al cursor.
  const tilt = contextSafe((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to('.story-tilt', { rotateY: x * 14, rotateX: -y * 14, duration: 0.6, ease: 'power3.out' });
  });
  const untilt = contextSafe(() => {
    gsap.to('.story-tilt', { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' });
  });

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden" aria-label="Mi historia">
      <div className="mx-auto flex h-full max-w-5xl flex-col items-center justify-center gap-10 px-6 md:flex-row md:gap-20">
        <div className="[perspective:1000px]" onPointerMove={tilt} onPointerLeave={untilt}>
          <div className="story-tilt relative [transform-style:preserve-3d]">
            <div className="story-frame relative">
              <FrameDeco />
              <div
                className={`relative aspect-[3/4] ${FRAME_W} overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-1 ring-accent/50`}
              >
                {items.map((it, i) => (
                  <figure key={i} className="story-photo absolute inset-0" style={{ zIndex: i }}>
                    <Image src={it.src} alt={it.alt} fill sizes={SIZES} className="object-cover" priority={i === 0} />
                  </figure>
                ))}
                {/* Brillo suave en la parte de arriba, como un vidrio */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-50 bg-[linear-gradient(160deg,rgb(255_255_255/0.18),transparent_35%)]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-sm text-center md:text-left">
          <p className="eyebrow md:justify-start md:before:hidden">Mi historia</p>
          {/* Todas las frases en la misma celda: el bloque mide lo que la más larga */}
          <div className="mt-5 grid">
            {items.map((it, i) => (
              <div key={i} className="story-caption [grid-area:1/1]">
                <span className="text-gold font-display text-5xl leading-none md:text-6xl">{pad(i + 1)}</span>
                <p className="mt-3 font-serif text-[clamp(1.6rem,5.5vw,2.5rem)] leading-tight text-balance">
                  {it.caption}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex justify-center gap-2 md:justify-start" aria-hidden="true">
            {items.map((_, i) => (
              <span key={i} className="h-0.5 w-10 overflow-hidden rounded-full bg-ink/20">
                <span className="story-bar block h-full origin-left bg-accent" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryStacked({ items }: { items: StoryItem[] }) {
  return (
    <section aria-label="Mi historia" className="px-6 py-24">
      <p className="eyebrow">Mi historia</p>
      <div className="mt-14 flex flex-col items-center gap-20">
        {items.map((it, i) => (
          <figure key={i} className="flex flex-col items-center text-center">
            <div className="relative">
              <FrameDeco />
              <div className={`relative aspect-[3/4] ${FRAME_W} overflow-hidden rounded-[1.75rem] ring-1 ring-accent/50`}>
                <Image src={it.src} alt={it.alt} fill sizes={SIZES} className="object-cover" />
              </div>
            </div>
            <figcaption className="mt-10 max-w-sm">
              <span className="text-gold font-display text-5xl leading-none">{pad(i + 1)}</span>
              <span className="mt-3 block font-serif text-[clamp(1.6rem,5.5vw,2.5rem)] leading-tight text-balance">
                {it.caption}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
