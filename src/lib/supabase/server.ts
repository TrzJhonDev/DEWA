import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { publicEnv } from './env';

/**
 * Cliente para el servidor (Server Components, Server Actions y Route Handlers) con la sesión del usuario.
 * Crea uno nuevo en cada petición: nunca guardarlo en una variable global (mezclaría sesiones).
 *
 * Ojo con Cache Components: leer cookies vuelve dinámica la parte de la página que lo usa;
 * ponla dentro de <Suspense> para que el resto siga siendo estático.
 */
export async function createClient() {
  const { url, publishableKey } = publicEnv();
  const cookieStore = await cookies();

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) cookieStore.set(name, value, options);
        } catch {
          // Un Server Component no puede escribir cookies. No pasa nada:
          // el proxy (src/proxy.ts) ya renovó la sesión antes de llegar aquí.
        }
      },
    },
  });
}
