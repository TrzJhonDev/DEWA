'use client';
import { useRef, useState } from 'react';
import { Ambient } from '@/ui/Ambient';
import { MusicPlayer, type MusicHandle } from './audio/MusicPlayer';
import { SmoothScroll } from './motion/SmoothScroll';
import { useScrollReveal } from './motion/useScrollReveal';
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
import { themeFontVars } from './themes/fonts';
import { getTheme } from './themes/registry';
import './themes/styles';

/**
 * Arma la invitación completa a partir del contenido.
 *
 * - El aspecto sale del tema (content.themeId → themes/registry.ts): colores, letras, fondo animado,
 *   forma de revelar el nombre y confeti. Cambiar el tema no exige tocar ninguna escena.
 * - Las escenas opcionales solo aparecen si el contenido las trae: sin fotos no hay historia,
 *   sin padres ni padrinos no hay escena de personas, con dos lugares hay dos escenas, etc.
 */
export function Invitation({ content }: { content: InvitationContent }) {
  const music = useRef<MusicHandle>(null);
  const [revealed, setRevealed] = useState(false);
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root);
  const { honoree } = content;
  const theme = getTheme(content.themeId);

  // La zona horaria viene del contenido: la fecha se ve igual en el servidor y en cualquier celular.
  const dateLabel = new Intl.DateTimeFormat('es', { dateStyle: 'full', timeZone: content.timezone }).format(
    new Date(content.date),
  );

  return (
    <SmoothScroll>
      {/* isolate: el fondo animado (z-index negativo) queda detrás del contenido pero delante del color base */}
      <main ref={root} className={`theme-${content.themeId} ${themeFontVars} isolate`}>
        <Ambient {...theme.motion.ambient} />
        {/* 1 */}
        <Envelope name={honoree.name} onOpen={() => void music.current?.start()} onReveal={() => setRevealed(true)} />
        {/* 2 */}
        <Reveal
          name={honoree.name}
          phrase={honoree.phrase}
          dateLabel={dateLabel}
          play={revealed}
          variant={theme.motion.reveal}
        />
        {/* 3 */}
        <Countdown date={content.date} />
        {/* 4 */}
        {content.story.length > 0 && <Story items={content.story} />}
        {/* 5 */}
        {(content.parents.length > 0 || content.godparents.length > 0) && (
          <People parents={content.parents} godparents={content.godparents} />
        )}
        {/* 6 y 7: una escena por lugar */}
        {content.venues.map((v, i) => (
          <Venue key={i} v={v} />
        ))}
        {/* 8 */}
        {content.itinerary.length > 0 && <Itinerary items={content.itinerary} />}
        {/* 9 */}
        {content.dressCode && <DressCode {...content.dressCode} />}
        {/* 10 */}
        {content.gifts && <Gifts {...content.gifts} />}
        {/* 11 */}
        <Rsvp honoree={honoree.name} {...content.rsvp} confettiColors={theme.confetti} />
        {/* 12 */}
        <Closing name={honoree.name} />
        {/* Dentro de <main> para heredar los colores del tema */}
        {content.music && <MusicPlayer ref={music} src={content.music.src} title={content.music.title} />}
      </main>
    </SmoothScroll>
  );
}
