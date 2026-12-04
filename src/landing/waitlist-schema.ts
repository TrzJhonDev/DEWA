import { z } from 'zod';

export const EVENT_TYPES = {
  xv: 'XV años',
  boda: 'Boda',
  bautizo: 'Bautizo o primera comunión',
  otro: 'Otro evento',
} as const;

const Email = z.email();

/** Acepta correo o número de WhatsApp (10 a 15 dígitos; espacios, guiones, paréntesis y + se ignoran). */
const Contact = z
  .string()
  .trim()
  .min(1, 'Escribe tu correo o tu WhatsApp.')
  .max(120, 'Es demasiado largo.')
  .transform((value, ctx) => {
    if (value.includes('@')) {
      if (Email.safeParse(value).success) return { kind: 'email' as const, value: value.toLowerCase() };
      ctx.addIssue({ code: 'custom', message: 'Ese correo no parece válido.' });
      return z.NEVER;
    }
    const digits = value.replace(/[\s()+.-]/g, '');
    if (/^\d{10,15}$/.test(digits)) return { kind: 'whatsapp' as const, value: digits };
    ctx.addIssue({ code: 'custom', message: 'Escribe un correo o un número de WhatsApp con código de país (10 a 15 dígitos).' });
    return z.NEVER;
  });

export const WaitlistEntry = z.object({
  name: z.string().trim().min(2, 'Escribe tu nombre (mínimo 2 letras).').max(60, 'Usa máximo 60 letras.'),
  contact: Contact,
  eventType: z.enum(['xv', 'boda', 'bautizo', 'otro'] satisfies (keyof typeof EVENT_TYPES)[], {
    error: 'Elige el tipo de evento.',
  }),
  /** Campo trampa: invisible para las personas; los bots lo llenan. */
  website: z.string().max(0).optional(),
});

export type WaitlistState =
  | { status: 'idle' }
  | { status: 'ok'; name: string }
  | {
      status: 'error';
      message: string;
      fieldErrors: Partial<Record<'name' | 'contact' | 'eventType', string>>;
      /** Lo escrito, para no borrarlo si hay un error (React limpia el formulario al enviarlo). */
      values: { name: string; contact: string; eventType: string };
    };
