import { z } from 'zod';
import { themeIds } from './themes/registry';

/** Hora local del evento en formato 24 h: "18:00". */
const Time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Usa el formato HH:MM');

/** Solo enlaces http(s): bloquea `javascript:` y similares cuando el contenido venga de usuarios. */
const SafeUrl = z.url({ protocol: /^https?$/ });

/** Color hexadecimal: "#C9A24B". */
const HexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Usa un color como #C9A24B');

export const Venue = z.object({
  kind: z.enum(['ceremony', 'reception']),
  title: z.string().max(60),
  name: z.string().max(80),
  address: z.string().max(160),
  time: Time,
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});
export type Venue = z.infer<typeof Venue>;

export const StoryItem = z.object({
  src: z.string(),
  alt: z.string().max(120),
  caption: z.string().max(120),
});
export type StoryItem = z.infer<typeof StoryItem>;

export const InvitationContent = z.object({
  eventType: z.literal('xv'),
  /** Plantilla: uno de los temas de themes/registry.ts. */
  themeId: z.enum(themeIds),
  honoree: z.object({ name: z.string().min(1).max(40), phrase: z.string().max(160) }),
  /** ISO con zona: "2027-04-17T18:00:00-06:00". */
  date: z.iso.datetime({ offset: true }),
  /** Zona horaria IANA para mostrar fechas y horas: "America/Mexico_City". */
  timezone: z.string().default('America/Mexico_City'),
  parents: z.array(z.string().max(80)).max(4),
  godparents: z.array(z.object({ role: z.string().max(40), names: z.string().max(80) })).max(8),
  story: z.array(StoryItem).max(8),
  venues: z.array(Venue).min(1).max(2),
  itinerary: z.array(z.object({ time: Time, label: z.string().max(40) })).max(10),
  dressCode: z
    .object({ label: z.string().max(40), note: z.string().max(160).optional(), colors: z.array(HexColor).max(5) })
    .optional(),
  gifts: z
    .object({
      note: z.string().max(240),
      links: z.array(z.object({ label: z.string().max(40), url: SafeUrl })).max(4),
    })
    .optional(),
  rsvp: z.object({
    /** Fecha límite "AAAA-MM-DD". */
    deadline: z.iso.date(),
    maxCompanions: z.number().int().min(0).max(10),
    /** Solo en la demo (Paso 1.11): número con lada internacional, sin "+" ni espacios. */
    whatsapp: z.string().regex(/^\d{10,15}$/).optional(),
  }),
  music: z.object({ src: z.string(), title: z.string().max(60) }).optional(),
});

/** Lo que se escribe a mano (los campos con valor por defecto son opcionales). */
export type InvitationInput = z.input<typeof InvitationContent>;
/** Lo que reciben las escenas, ya validado y con valores por defecto. */
export type InvitationContent = z.output<typeof InvitationContent>;
