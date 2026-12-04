'use client';
import { useSyncExternalStore } from 'react';

export type TimeLeft = { días: number; horas: number; min: number; seg: number };

/** Tiempo restante hasta `target` (ms). Nunca negativo: el día del evento queda en cero. */
export function timeLeft(target: number, now: number): TimeLeft {
  const ms = Math.max(0, target - now);
  return {
    días: Math.floor(ms / 86_400_000),
    horas: Math.floor((ms / 3_600_000) % 24),
    min: Math.floor((ms / 60_000) % 60),
    seg: Math.floor((ms / 1000) % 60),
  };
}

// Reloj compartido que "late" una vez por segundo.
function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const nowInSeconds = () => Math.floor(Date.now() / 1000);
// En el servidor no hay hora del invitado: se dibujan ceros y el navegador los reemplaza (sin error de hidratación).
const serverNow = () => null;

/** Escena 3: días · horas · minutos · segundos que faltan para el evento. */
export function Countdown({ date }: { date: string }) {
  const now = useSyncExternalStore(subscribe, nowInSeconds, serverNow);
  const target = new Date(date).getTime();
  const t = now === null ? null : timeLeft(target, now * 1000);
  const arrived = t !== null && t.días + t.horas + t.min + t.seg === 0;

  return (
    <section className="scene">
      <div className="w-full text-center">
        <p data-reveal className="eyebrow">{arrived ? '¡Llegó el gran día!' : 'Faltan'}</p>
        <div
          className="mx-auto mt-10 grid w-[min(100%,34rem)] grid-cols-4 gap-2.5 sm:gap-4"
          role="timer"
          aria-live="off"
        >
          {Object.entries(t ?? { días: 0, horas: 0, min: 0, seg: 0 }).map(([label, value]) => (
            <div
              key={label}
              data-reveal="scale"
              className="card-glass card-hover relative overflow-hidden rounded-2xl px-1 py-5 sm:py-7"
            >
              {/* Línea dorada arriba de cada número */}
              <span aria-hidden="true" className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
              {/* key = valor: al cambiar, el número entra con una pequeña animación (.tick) */}
              <span key={value} className="tick block font-serif text-[clamp(2.25rem,9vw,3.75rem)] leading-none tabular-nums">
                {String(value).padStart(2, '0')}
              </span>
              <span className="mt-2 block text-[0.65rem] tracking-[0.25em] text-accent uppercase sm:text-xs">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
