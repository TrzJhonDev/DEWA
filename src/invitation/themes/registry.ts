/**
 * Registro de temas (plantillas).
 *
 * Una plantilla = un tema visual sobre las MISMAS 12 escenas. Cambia colores, letras,
 * fondo animado y la forma de revelar el nombre; nunca la estructura ni los textos.
 *
 * Para agregar una plantilla nueva:
 *  1. Copia una carpeta de `themes/` y cambia sus variables en `theme.css`.
 *  2. Si usa letras nuevas, agrégalas en `themes/fonts.ts`.
 *  3. Impórtala en `themes/styles.ts` y agrégala aquí abajo.
 *  4. Revisa cómo se ve en /demo/<id> (celular y computadora, con y sin "Reducir movimiento").
 *
 * Este archivo solo tiene datos: lo usan la invitación, el panel y el validador del contenido.
 */

/** Adornos que flotan en el fondo (ver src/ui/Ambient.tsx). */
export type AmbientMotif = 'butterflies' | 'petals' | 'bokeh' | 'shooting-stars';

/** Cómo aparece el nombre en la escena 2 (ver scenes/Reveal.tsx). */
export type RevealVariant = 'rise' | 'drop' | 'blur' | 'spread';

/** Plan mínimo para usar la plantilla (mismos valores que la columna events.plan). */
export type ThemeTier = 'basico' | 'premium' | 'gala';

export type ThemeDef = {
  name: string;
  description: string;
  eventTypes: readonly 'xv'[];
  tier: ThemeTier;
  /** Captura de la escena 2 (nombre) para elegir plantilla en el editor: public/themes/<id>.jpg, 360×480. */
  preview: string;
  /** Colores principales: muestras en el selector y sugerencia de código de vestimenta. */
  palette: readonly [string, string, string];
  motion: {
    reveal: RevealVariant;
    ambient: { motif: AmbientMotif; count: number; stars: boolean };
  };
  /** Colores del confeti al confirmar asistencia. */
  confetti: readonly string[];
};

export const themes = {
  'midnight-butterflies': {
    name: 'Mariposas de Medianoche',
    description: 'Azul medianoche, dorado y mariposas que cruzan un cielo estrellado.',
    eventTypes: ['xv'],
    tier: 'premium',
    preview: '/themes/midnight-butterflies.jpg',
    palette: ['#0B1026', '#C9A24B', '#E8E1F5'],
    motion: { reveal: 'rise', ambient: { motif: 'butterflies', count: 5, stars: true } },
    confetti: ['#C9A24B', '#E8E1F5', '#FFFFFF'],
  },
  'jardin-de-rosas': {
    name: 'Jardín de Rosas',
    description: 'Fondo claro rosa empolvado, letras románticas y pétalos que caen.',
    eventTypes: ['xv'],
    tier: 'premium',
    preview: '/themes/jardin-de-rosas.jpg',
    palette: ['#FBF1EC', '#934459', '#3B1823'],
    motion: { reveal: 'drop', ambient: { motif: 'petals', count: 9, stars: false } },
    confetti: ['#934459', '#E7A9B5', '#F7D9DF', '#FFFFFF'],
  },
  'esmeralda-real': {
    name: 'Esmeralda Real',
    description: 'Verde esmeralda profundo con dorado y destellos que suben como polvo de oro.',
    eventTypes: ['xv'],
    tier: 'premium',
    preview: '/themes/esmeralda-real.jpg',
    palette: ['#04201B', '#D6B25E', '#CFE8DF'],
    motion: { reveal: 'blur', ambient: { motif: 'bokeh', count: 14, stars: true } },
    confetti: ['#D6B25E', '#CFE8DF', '#138A72'],
  },
  'noche-de-plata': {
    name: 'Noche de Plata',
    description: 'Negro y plata, elegante y moderna, con estrellas fugaces.',
    eventTypes: ['xv'],
    tier: 'premium',
    preview: '/themes/noche-de-plata.jpg',
    palette: ['#0B0C10', '#C3CAD6', '#FFFFFF'],
    motion: { reveal: 'spread', ambient: { motif: 'shooting-stars', count: 4, stars: true } },
    confetti: ['#C3CAD6', '#FFFFFF', '#8A93A3'],
  },
} as const satisfies Record<string, ThemeDef>;

export type ThemeId = keyof typeof themes;

/** Lista de ids para validar el contenido (z.enum necesita al menos uno). */
export const themeIds = Object.keys(themes) as [ThemeId, ...ThemeId[]];

export function getTheme(id: ThemeId): ThemeDef {
  return themes[id];
}
