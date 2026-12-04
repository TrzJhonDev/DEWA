'use client';
// Prueba temporal del Paso 1.4: confirma que Lenis y ScrollTrigger van sincronizados.
// Se elimina en el Paso 1.12, cuando /demo muestre la invitación completa.
import { useRef } from 'react';
import { gsap, useGSAP } from '@/invitation/motion/gsap';

const sections = ['Escena de prueba 1', 'Escena de prueba 2', 'Escena de prueba 3'];

export function MotionCheck() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Barra superior que sigue al scroll (scrub): si Lenis y ScrollTrigger no estuvieran
      // sincronizados, iría a saltos o retrasada respecto al contenido.
      gsap.to('.mc-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: true },
      });

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.mc-title').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 60,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 80%' },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <div className="mc-progress fixed inset-x-0 top-0 z-50 h-1 origin-left scale-x-0 bg-accent" />
      {sections.map((label, i) => (
        <section key={label} className={`scene ${i % 2 ? 'bg-surface-2' : ''}`}>
          <h2 className="mc-title font-serif text-title">{label}</h2>
        </section>
      ))}
    </div>
  );
}
