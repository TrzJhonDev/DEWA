'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { gsap, useGSAP } from '../motion/gsap';
import { useReducedMotion } from '../motion/useReducedMotion';
import type { StoryItem } from '../schema';

/**
 * Escena 4: la sección se fija en pantalla y el scroll va revelando una foto tras otra.
 * Con "Reducir movimiento" (o una sola foto) se muestran las fotos una debajo de otra.
 */
export function Story({ items }: { items: StoryItem[] }) {
  const reduced = useReducedMotion();
  if (reduced || items.length < 2) return <StoryStacked items={items} />;
  return <StoryPinned items={items} />;
}

function StoryPinned({ items }: { items: StoryItem[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const photos = gsap.utils.toArray<HTMLElement>('.story-photo');
      const captions = gsap.utils.toArray<HTMLElement>('.story-caption');

      // Estado inicial: solo la primera foto y su frase; las demás esperan "debajo".
      gsap.set(photos.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(captions.slice(1), { autoAlpha: 0, y: 30 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: `+=${(items.length - 1) * 100}%`, // una pantalla de scroll por cada foto nueva
          pin: true,
          scrub: 1, // la animación sigue al dedo con 1 s de suavizado
        },
      });

      photos.slice(1).forEach((photo, i) => {
        tl.to(photo, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' })
          .to(photos[i].querySelector('img'), { scale: 1.15, ease: 'none' }, '<') // la foto anterior se acerca un poco
          .to(captions[i], { autoAlpha: 0, y: -30 }, '<')
          .to(captions[i + 1], { autoAlpha: 1, y: 0 }, '<0.3');
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden" aria-label="Mi historia">
      {items.map((it, i) => (
        <figure key={i} className="story-photo absolute inset-0" style={{ zIndex: i }}>
          <Image
            src={it.src}
            alt={it.alt}
            fill
            sizes="100vw"
            className="object-cover"
            priority={i === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 via-35% to-transparent" />
        </figure>
      ))}
      {items.map((it, i) => (
        <p
          key={i}
          className="story-caption absolute inset-x-6 bottom-[14svh] z-50 text-center font-serif text-title leading-tight text-balance [text-shadow:0_2px_14px_rgb(0_0_0/0.9)]"
        >
          {it.caption}
        </p>
      ))}
    </section>
  );
}

function StoryStacked({ items }: { items: StoryItem[] }) {
  return (
    <section aria-label="Mi historia">
      {items.map((it, i) => (
        <figure key={i} className="relative h-[100svh]">
          <Image src={it.src} alt={it.alt} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 via-35% to-transparent" />
          <figcaption className="absolute inset-x-6 bottom-[14svh] text-center font-serif text-title leading-tight text-balance [text-shadow:0_2px_14px_rgb(0_0_0/0.9)]">
            {it.caption}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
