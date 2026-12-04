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

/**
 * Arma la invitación completa a partir del contenido.
 * Las escenas opcionales solo aparecen si el contenido las trae (sin fotos no hay historia, etc.).
 */
export function Invitation({ content }: { content: InvitationContent }) {
  const music = useRef<MusicHandle>(null);
  const [revealed, setRevealed] = useState(false);
  const { honoree } = content;

  // La zona horaria viene del contenido: la fecha se ve igual en el servidor y en cualquier celular.
  const dateLabel = new Intl.DateTimeFormat('es', { dateStyle: 'full', timeZone: content.timezone }).format(
    new Date(content.date),
  );

  return (
    <SmoothScroll>
      <main className={`theme-${content.themeId}`}>
        {/* 1 */}
        <Envelope name={honoree.name} onOpen={() => void music.current?.start()} onReveal={() => setRevealed(true)} />
        {/* 2 */}
        <Reveal name={honoree.name} phrase={honoree.phrase} dateLabel={dateLabel} play={revealed} />
        {/* 3 */}
        <Countdown date={content.date} />
        {/* 4 */}
        {content.story.length > 0 && <Story items={content.story} />}
        {/* 5 */}
        <People parents={content.parents} godparents={content.godparents} />
        {/* 6 y 7: una escena por lugar */}
        {content.venues.map((v) => (
          <Venue key={v.kind} v={v} />
        ))}
        {/* 8 */}
        <Itinerary items={content.itinerary} />
        {/* 9 */}
        {content.dressCode && <DressCode {...content.dressCode} />}
        {/* 10 */}
        {content.gifts && <Gifts {...content.gifts} />}
        {/* 11 */}
        <Rsvp honoree={honoree.name} {...content.rsvp} />
        {/* 12 */}
        <Closing name={honoree.name} />
        {/* Dentro de <main> para heredar los colores del tema */}
        {content.music && <MusicPlayer ref={music} src={content.music.src} title={content.music.title} />}
      </main>
    </SmoothScroll>
  );
}
