'use server';

import { randomBytes } from 'node:crypto';
import { refresh } from 'next/cache';
import { requireHost } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

/**
 * "Crear invitación": guarda un borrador vacío del anfitrión.
 * Usa el cliente con su sesión (no la llave secreta): la base solo deja crear borradores propios.
 * En el paso 3.6 este botón llevará directo al editor.
 */
export async function createDraftEvent() {
  const host = await requireHost();
  const supabase = await createClient();
  const { error } = await supabase.from('events').insert({
    owner_id: host.id,
    slug: `borrador-${randomBytes(4).toString('hex')}`,
    theme_id: 'midnight-butterflies',
  });
  if (error) {
    console.error('[app] crear borrador:', error.code, error.message);
    throw new Error('No pudimos crear la invitación. Intenta de nuevo.');
  }
  refresh();
}
