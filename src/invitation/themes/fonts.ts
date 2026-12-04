import { Allura, Great_Vibes, Italiana, Playfair_Display } from 'next/font/google';

/*
 * Letras extra de las plantillas. Las de "Mariposas de Medianoche" (Pinyon Script, Cormorant y
 * Manrope) ya vienen del layout principal porque también las usa la landing.
 *
 * preload: false → no se descargan en todas las invitaciones, solo cuando el tema las usa.
 * Mientras el invitado ve el sobre cerrado hay tiempo de sobra para que lleguen.
 */
const greatVibes = Great_Vibes({ variable: '--font-great-vibes', weight: '400', subsets: ['latin'], preload: false });
const playfair = Playfair_Display({
  variable: '--font-playfair',
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  preload: false,
});
const italiana = Italiana({ variable: '--font-italiana', weight: '400', subsets: ['latin'], preload: false });
const allura = Allura({ variable: '--font-allura', weight: '400', subsets: ['latin'], preload: false });

/** Clases que crean las variables --font-* de todas las plantillas (van en el <main> de la invitación). */
export const themeFontVars = [greatVibes, playfair, italiana, allura].map((f) => f.variable).join(' ');
