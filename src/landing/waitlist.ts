'use server';

import { appendFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { WaitlistEntry, type WaitlistState } from './waitlist-schema';

/**
 * Almacén provisional: un archivo JSON por línea en `data/waitlist.jsonl` (fuera de Git: son datos personales).
 * En la Parte 3 se cambia por una tabla de la base de datos; el formulario no cambia.
 */
const FILE = path.join(process.cwd(), 'data', 'waitlist.jsonl');

export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const raw = {
    name: String(formData.get('name') ?? ''),
    contact: String(formData.get('contact') ?? ''),
    eventType: String(formData.get('eventType') ?? ''),
    website: String(formData.get('website') ?? ''),
  };

  const parsed = WaitlistEntry.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Extract<WaitlistState, { status: 'error' }>['fieldErrors'] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === 'website') return { status: 'ok', name: raw.name.trim() }; // bot: fingir éxito, no guardar
      if ((field === 'name' || field === 'contact' || field === 'eventType') && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return {
      status: 'error',
      message: 'Revisa los datos marcados.',
      fieldErrors,
      values: { name: raw.name, contact: raw.contact, eventType: raw.eventType },
    };
  }

  const { name, contact, eventType } = parsed.data;
  try {
    // Si ya estaba anotada (mismo correo o número), no se duplica; la respuesta es la misma.
    const existing = await readFile(FILE, 'utf8').catch(() => '');
    const already = existing
      .split('\n')
      .filter(Boolean)
      .some((line) => {
        try {
          return (JSON.parse(line) as { contact?: { value?: string } }).contact?.value === contact.value;
        } catch {
          return false;
        }
      });

    if (!already) {
      await mkdir(path.dirname(FILE), { recursive: true });
      await appendFile(FILE, JSON.stringify({ name, contact, eventType, createdAt: new Date().toISOString() }) + '\n');
    }
  } catch (error) {
    console.error('No se pudo guardar en la lista de espera', error);
    return {
      status: 'error',
      message: 'No pudimos guardar tus datos. Intenta de nuevo en un momento.',
      fieldErrors: {},
      values: { name: raw.name, contact: raw.contact, eventType: raw.eventType },
    };
  }

  return { status: 'ok', name: name.split(' ')[0] };
}
