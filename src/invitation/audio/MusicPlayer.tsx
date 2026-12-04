'use client';
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';

export type MusicHandle = { start: () => Promise<void> };

type Props = { src: string; title: string; ref?: Ref<MusicHandle> };

/**
 * Música de fondo. Los navegadores no dejan reproducir audio sin un gesto del usuario,
 * por eso `start()` se llama desde el toque que abre el sobre.
 */
export function MusicPlayer({ src, title, ref }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  // Recuerda si la música sonaba al salir de la pestaña, para reanudarla al volver.
  const resumeOnReturn = useRef(false);

  useImperativeHandle(ref, () => ({
    async start() {
      setVisible(true);
      const a = audio.current;
      if (!a) return;
      a.volume = 0.7; // en iPhone se ignora: iOS no deja cambiar el volumen por código
      try {
        await a.play();
        setPlaying(true);
      } catch {
        setPlaying(false); // el botón visible permite activarla a mano
      }
    },
  }));

  // Pausar al cambiar de pestaña o bloquear el celular; reanudar al volver.
  useEffect(() => {
    const onVisibility = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden) {
        resumeOnReturn.current = !a.paused;
        a.pause();
      } else if (resumeOnReturn.current) {
        a.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => setPlaying(false));
    else a.pause();
  };

  return (
    <>
      {/* preload="none": el MP3 no se descarga hasta abrir el sobre */}
      <audio
        ref={audio}
        src={src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {visible && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? `Pausar música: ${title}` : `Reproducir música: ${title}`}
          className={`fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 grid size-12 cursor-pointer place-items-center rounded-full border border-accent bg-surface/60 text-accent backdrop-blur transition-[scale,background-color] duration-300 hover:scale-110 hover:bg-accent/20 ${playing ? "pulse-ring" : ""}`}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
              <path d="M9 18V6l10-2v12" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <circle cx="7" cy="18" r="2.5" />
              <circle cx="17" cy="16" r="2.5" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}
