'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/invitation/motion/useReducedMotion';

/**
 * Grabación de la demo dentro de un marco de celular.
 * Se reproduce sola (sin sonido, en bucle) salvo con "Reducir movimiento": ahí queda quieta con controles.
 */
export function DemoVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduce) v.pause();
    else v.play().catch(() => {}); // si el navegador lo bloquea, queda el póster
  }, [reduce]);

  return (
    <div className="relative mx-auto w-[min(72vw,300px)] rounded-[2.6rem] border border-ink/15 bg-black p-2.5 shadow-2xl shadow-black/60 ring-1 ring-accent/20">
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
    </div>
  );
}
