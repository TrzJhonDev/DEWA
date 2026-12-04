'use client';
import { useRef } from 'react';
import { MusicPlayer, type MusicHandle } from './audio/MusicPlayer';
import { SmoothScroll } from './motion/SmoothScroll';
import { Envelope } from './scenes/Envelope';
import type { InvitationContent } from './schema';
import './themes/midnight-butterflies/theme.css';

type Props = {
  content: InvitationContent;
  /** Temporal: secciones de prueba mientras se construyen las escenas (se quita en el Paso 1.12). */
  children?: React.ReactNode;
};

/** Arma todas las escenas en orden a partir del contenido. */
export function Invitation({ content, children }: Props) {
  const music = useRef<MusicHandle>(null);

  return (
    <SmoothScroll>
      <main className={`theme-${content.themeId}`}>
        <Envelope name={content.honoree.name} onOpen={() => void music.current?.start()} />
        {children}
        {content.music && <MusicPlayer ref={music} src={content.music.src} title={content.music.title} />}
      </main>
    </SmoothScroll>
  );
}
