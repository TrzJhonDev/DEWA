'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/invitation/motion/useReducedMotion';

/**
 * Grabación de la demo dentro de un marco de celular que flota y, con mouse, se inclina hacia el cursor.
 * Se reproduce sola (sin sonido, en bucle) salvo con "Reducir movimiento": ahí queda quieta con controles.
 */
export function DemoVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduce) v.pause();
    else v.play().catch(() => {}); // si el navegador lo bloquea, queda el póster
  }, [reduce]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduce || !phone.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    phone.current.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 12}deg)`;
  };
  const onLeave = () => {
    if (phone.current) phone.current.style.transform = '';
  };

  return (
    <div className="relative mx-auto w-fit [perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* Resplandor detrás del celular */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[150%] -translate-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--c-glow)_60%,transparent),color-mix(in_oklab,var(--c-accent)_12%,transparent)_40%,transparent_68%)]"
      />
      <div className="float">
        <div
          ref={phone}
          className="relative w-[min(72vw,300px)] rounded-[2.6rem] border border-ink/15 bg-black p-2.5 shadow-[0_50px_100px_-30px_rgb(0_0_0/0.9),0_0_60px_-20px_var(--c-accent)] ring-1 ring-accent/30 transition-transform duration-500 ease-out"
        >
          <video
            ref={video}
            src="/landing/demo.mp4"
            poster="/landing/demo-poster.jpg"
            width={540}
            height={1168}
            muted
            loop
            playsInline
            preload="metadata"
            controls={reduce}
            aria-label="Grabación de la invitación demo: el sobre se abre, aparece el nombre, la cuenta regresiva y las fotos"
            className="block aspect-[540/1168] w-full rounded-[2rem] bg-surface object-cover"
          />
          {/* Reflejo de vidrio */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-[2rem] bg-[linear-gradient(135deg,rgb(255_255_255/0.14),transparent_40%)]"
          />
        </div>
      </div>
    </div>
  );
}
