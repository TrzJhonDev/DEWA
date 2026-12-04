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
      <div className="text-center">
        <p className="mb-8 tracking-[0.3em] text-accent uppercase">{arrived ? '¡Llegó el gran día!' : 'Faltan'}</p>
        <div className="grid w-[min(100%,22rem)] grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="off">
          {Object.entries(t ?? { días: 0, horas: 0, min: 0, seg: 0 }).map(([label, value]) => (
            <div key={label} className="rounded-xl border border-ink/15 bg-surface-2/60 px-1 py-4">
              <span className="block font-serif text-4xl tabular-nums">{String(value).padStart(2, '0')}</span>
              <span className="text-xs tracking-widest uppercase opacity-70">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
