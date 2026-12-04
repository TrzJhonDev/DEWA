'use client';
import { useRef, useState } from 'react';
import { MusicPlayer, type MusicHandle } from './audio/MusicPlayer';
import { SmoothScroll } from './motion/SmoothScroll';
import { Closing } from './scenes/Closing';
import { Countdown } from './scenes/Countdown';
import { DressCode } from './scenes/DressCode';
import { Envelope } from './scenes/Envelope';
import { Gifts } from './scenes/Gifts';
import { Itinerary } from './scenes/Itinerary';
import { People } from './scenes/People';
import { Reveal } from './scenes/Reveal';
import { Rsvp } from './scenes/Rsvp';
import { Story } from './scenes/Story';
import { Venue } from './scenes/Venue';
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
  const [revealed, setRevealed] = useState(false);

  // La zona horaria viene del contenido: la fecha se ve igual en el servidor y en cualquier celular.
  const dateLabel = new Intl.DateTimeFormat('es', { dateStyle: 'full', timeZone: content.timezone }).format(
    new Date(content.date),
  );

  return (
    <SmoothScroll>
      <main className={`theme-${content.themeId}`}>
        <Envelope
          name={content.honoree.name}
          onOpen={() => void music.current?.start()}
          onReveal={() => setRevealed(true)}
        />
        <Reveal name={content.honoree.name} phrase={content.honoree.phrase} dateLabel={dateLabel} play={revealed} />
        <Countdown date={content.date} />
        {content.story.length > 0 && <Story items={content.story} />}
        <People parents={content.parents} godparents={content.godparents} />
        {content.venues.map((v) => (
          <Venue key={v.kind} v={v} />
        ))}
        <Itinerary items={content.itinerary} />
        {content.dressCode && <DressCode {...content.dressCode} />}
        {content.gifts && <Gifts {...content.gifts} />}
        <Rsvp honoree={content.honoree.name} {...content.rsvp} />
        <Closing name={content.honoree.name} />
        {children}
        {content.music && <MusicPlayer ref={music} src={content.music.src} title={content.music.title} />}
      </main>
    </SmoothScroll>
  );
}
