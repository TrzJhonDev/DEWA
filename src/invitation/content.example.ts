import { InvitationContent, type InvitationInput } from './schema';
import { themes, type ThemeId } from './themes/registry';

/**
 * Datos de la demo "Mariposas de Medianoche".
 * Regla: ninguna escena escribe textos fijos; todo sale de aquí.
 * Para una invitación nueva basta con copiar este archivo y cambiar los datos.
 */
const demoInput = {
  eventType: 'xv',
  themeId: 'midnight-butterflies',
  honoree: { name: 'Valentina', phrase: 'Hay momentos que se esperan toda la vida. Este es el mío.' },
  date: '2027-04-17T18:00:00-06:00',
  timezone: 'America/Mexico_City',
  parents: ['Laura Méndez', 'Ricardo Torres'],
  godparents: [{ role: 'Padrinos de honor', names: 'Ana y Jorge Ruiz' }],
  story: [
    { src: '/demo/historia-mariposas.jpg', alt: 'Dos mariposas sobre una flor bajo el cielo estrellado', caption: 'Ayer soñaba con este día…' },
    { src: '/demo/historia-pastel.jpg', alt: 'Pastel de tres pisos con flores lilas y luces de fiesta', caption: '…hoy lo celebro con quienes más quiero.' },
    { src: '/demo/historia-vestido.jpg', alt: 'Vestido de XV años azul claro visto de espaldas en un jardín', caption: 'Quince años de historias.' },
    { src: '/demo/historia-bengalas.jpg', alt: 'Manos sosteniendo luces de bengala encendidas', caption: 'Y las mejores están por venir.' },
  ],
  venues: [
    {
      kind: 'ceremony',
      title: 'Misa de acción de gracias',
      name: 'Parroquia de San Juan',
      address: 'Av. Principal 123',
      time: '17:00',
      lat: 19.4326,
      lng: -99.1332,
    },
    {
      kind: 'reception',
      title: 'Recepción',
      name: 'Salón Los Candiles',
      address: 'Calle Jardín 45',
      time: '19:00',
      lat: 19.4361,
      lng: -99.1415,
    },
  ],
  itinerary: [
    { time: '17:00', label: 'Misa' },
    { time: '19:00', label: 'Recepción' },
    { time: '20:00', label: 'Vals' },
    { time: '21:00', label: 'Cena' },
    { time: '22:00', label: '¡A bailar!' },
  ],
  dressCode: {
    label: 'Formal',
    note: 'El color lila está reservado para la quinceañera',
    colors: ['#0B1026', '#C9A24B', '#E8E1F5'],
  },
  gifts: {
    note: 'Tu presencia es mi mejor regalo. Si deseas obsequiarme algo:',
    links: [{ label: 'Mesa de regalos', url: 'https://example.com' }],
  },
  rsvp: { deadline: '2027-04-01', maxCompanions: 2 },
  music: { src: '/demo/musica.mp3', title: 'Piano Waltz · Clavier-Music' },
} satisfies InvitationInput;

/** Validado al importar: si un dato no cumple el esquema, la demo falla al compilar o al cargar, no frente al invitado. */
export const demoContent: InvitationContent = InvitationContent.parse(demoInput);

/**
 * La misma demo con otra plantilla (para /demo/<tema>): solo cambia el tema y los colores
 * sugeridos de vestimenta. Así se comprueba que el tema cambia todo el aspecto sin tocar escenas.
 */
export function demoContentFor(themeId: ThemeId): InvitationContent {
  if (themeId === demoContent.themeId) return demoContent;
  return InvitationContent.parse({
    ...demoInput,
    themeId,
    dressCode: { label: 'Formal', note: 'Te sugerimos estos colores', colors: [...themes[themeId].palette] },
  } satisfies InvitationInput);
}
