import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { publicEnv } from './env';

/**
 * Cliente con la llave secreta: se salta las políticas RLS y puede leer y escribir todo.
 *
 * Solo para el servidor y solo para tareas que no pertenecen a un usuario
 * (webhooks de pago, publicar una invitación ya pagada, guardar una confirmación de un invitado).
 * `server-only` hace fallar la compilación si algún componente del navegador lo importa.
 * La variable NO lleva el prefijo NEXT_PUBLIC_, así que Next.js nunca la incluye en el navegador.
 */
export function createAdminClient() {
  const { url } = publicEnv();
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret) {
    throw new Error(
      'Falta SUPABASE_SECRET_KEY en .env.local (Supabase → Project Settings → API Keys → Secret keys).',
    );
  }
  return createClient(url, secret, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
