'use client';
import { useEffect, useRef, type CSSProperties } from 'react';
import type { AmbientMotif } from '@/invitation/themes/registry';

/** Números pseudoaleatorios con semilla: todo sale igual en el servidor y en el navegador. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Una capa de estrellas dibujada con box-shadow sobre un solo punto (barato: se pinta una vez). */
function starField(count: number, seed: number, alpha: number) {
  const rand = seeded(seed);
  return Array.from({ length: count }, () => {
    const x = (rand() * 100).toFixed(2);
    const y = (rand() * 160).toFixed(2); // más alto que la pantalla: con el paralaje la capa sube
    const a = Math.round(alpha * (0.5 + rand() * 0.5) * 100);
    // El color sale del tema (--c-star); cada estrella con su propia intensidad.
    return `${x}vw ${y}vh 0 0 color-mix(in oklab, var(--c-star, #fff8e6) ${a}%, transparent)`;
  }).join(',');
}

const LAYERS = [
  { size: 1, shadow: starField(140, 7, 0.7), rise: '-18vh', tw: '5s' },
  { size: 2, shadow: starField(55, 21, 0.8), rise: '-35vh', tw: '3.6s' },
  { size: 3, shadow: starField(16, 42, 0.9), rise: '-55vh', tw: '2.8s' },
];

const FLIGHTS = [
  { path: 'fly-a', dur: '34s', delay: '-4s', size: 30, o: 0.75, flap: '0.3s' },
  { path: 'fly-b', dur: '41s', delay: '-18s', size: 22, o: 0.6, flap: '0.26s' },
  { path: 'fly-c', dur: '38s', delay: '-27s', size: 26, o: 0.7, flap: '0.34s' },
  { path: 'fly-a', dur: '47s', delay: '-31s', size: 18, o: 0.5, flap: '0.24s' },
  { path: 'fly-b', dur: '52s', delay: '-9s', size: 34, o: 0.55, flap: '0.36s' },
];

/** Mariposa: cada ala se cierra y abre con CSS (clases .bfly-wing-l / -r). */
function Butterfly({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 40 32" width={size} height={size * 0.8} fill="currentColor">
      <g className="bfly-wing-l">
        <path d="M20 16C16 6 7 1 3 4s0 12 9 13c-7 2-9 9-5 11s10-5 13-12Z" opacity="0.9" />
      </g>
      <g className="bfly-wing-r">
        <path d="M20 16c4-10 13-15 17-12s0 12-9 13c7 2 9 9 5 11s-10-5-13-12Z" opacity="0.9" />
      </g>
      <rect x="19.2" y="9" width="1.6" height="15" rx="0.8" />
    </svg>
  );
}

/** Pétalos que caen meciéndose y girando. */
function Petals({ count }: { count: number }) {
  const rand = seeded(99);
  return Array.from({ length: count }, (_, i) => {
    const size = 14 + rand() * 16;
    const style = {
      '--x': `${(rand() * 96).toFixed(1)}vw`,
      '--dur': `${(16 + rand() * 14).toFixed(1)}s`,
      '--delay': `${(-rand() * 30).toFixed(1)}s`,
      '--sway': `${(3 + rand() * 3).toFixed(1)}s`,
      '--drift': `${(rand() * 16 - 8).toFixed(1)}vw`,
      opacity: (0.45 + rand() * 0.45).toFixed(2),
    } as CSSProperties;
    return (
      <div key={i} className="petal" style={style}>
        <svg viewBox="0 0 24 30" width={size} height={size * 1.25} className="petal-spin">
          <path
            d="M12 1C5 7 2 14 4 21s6 8 8 8 6-1 8-8-1-14-8-20Z"
            fill={i % 3 === 0 ? 'var(--c-soft)' : 'var(--c-accent)'}
            opacity={i % 3 === 0 ? 0.95 : 0.55}
          />
        </svg>
      </div>
    );
  });
}

/** Destellos redondos y desenfocados que suben despacio (polvo de oro). */
function Bokeh({ count }: { count: number }) {
  const rand = seeded(57);
  return Array.from({ length: count }, (_, i) => {
    const size = 6 + rand() * 22;
    const style = {
      width: size,
      height: size,
      '--x': `${(rand() * 100).toFixed(1)}vw`,
      '--dur': `${(18 + rand() * 18).toFixed(1)}s`,
      '--delay': `${(-rand() * 36).toFixed(1)}s`,
      '--drift': `${(rand() * 12 - 6).toFixed(1)}vw`,
      '--o': (0.25 + rand() * 0.5).toFixed(2),
      filter: `blur(${(size / 9).toFixed(1)}px)`,
    } as CSSProperties;
    return <div key={i} className="bokeh" style={style} />;
  });
}

/** Estrellas fugaces: cruzan de vez en cuando (cada una pasa durante una parte pequeña de su ciclo). */
function ShootingStars({ count }: { count: number }) {
  const rand = seeded(31);
  return Array.from({ length: count }, (_, i) => {
    const style = {
      top: `${(rand() * 45).toFixed(1)}vh`,
      left: `${(35 + rand() * 70).toFixed(1)}vw`,
      '--dur': `${(7 + rand() * 7).toFixed(1)}s`,
      '--delay': `${(i * 2.7 + rand() * 2).toFixed(1)}s`,
    } as CSSProperties;
    return <div key={i} className="shooting-star" style={style} />;
  });
}

type Props = {
  motif?: AmbientMotif;
  /** Cuántos adornos (mariposas, pétalos…). */
  count?: number;
  /** Cielo con estrellas (los temas claros no las usan). */
  stars?: boolean;
};

/**
 * Fondo vivo: cielo con resplandores que se mueven despacio, estrellas con paralaje,
 * adornos del tema (mariposas, pétalos, destellos o estrellas fugaces) y, con mouse,
 * una luz que sigue al cursor. Todo es decorativo y va detrás del contenido;
 * con "Reducir movimiento" queda quieto y sin adornos.
 */
export function Ambient({ motif = 'butterflies', count = 3, stars = true }: Props) {
  const glow = useRef<HTMLDivElement>(null);

  // Luz que sigue al cursor: solo con mouse, como máximo una actualización por cuadro.
  useEffect(() => {
    const el = glow.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        el.dataset.on = '';
      });
    };
    const onLeave = () => delete el.dataset.on;
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-sky" />
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      {stars &&
        LAYERS.map((l) => (
          <div
            key={l.size}
            className="stars stars-twinkle stars-parallax"
            style={{ width: l.size, height: l.size, boxShadow: l.shadow, '--rise': l.rise, '--tw': l.tw } as CSSProperties}
          />
        ))}
      <div ref={glow} className="ambient-cursor" />
      {motif === 'butterflies' &&
        FLIGHTS.slice(0, count).map((f, i) => (
          <div
            key={i}
            className="bfly"
            style={
              { '--path': f.path, '--dur': f.dur, '--delay': f.delay, '--flap': f.flap, opacity: f.o } as CSSProperties
            }
          >
            <Butterfly size={f.size} />
          </div>
        ))}
      {motif === 'petals' && <Petals count={count} />}
      {motif === 'bokeh' && <Bokeh count={count} />}
      {motif === 'shooting-stars' && <ShootingStars count={count} />}
    </div>
  );
}
