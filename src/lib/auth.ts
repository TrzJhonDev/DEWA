import 'server-only';
import { io } from 'next/cache';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { createClient } from '@/lib/supabase/server';

export type Host = { id: string; email: string };

/**
 * El anfitrión con sesión, o null. Única puerta para saber "quién es": las páginas y
 * las Server Actions la llaman siempre (no confiar en lo que mande el navegador).
 *
 * getClaims valida la firma del token; getSession no lo hace y no sirve para autorizar.
 * cache(): en una misma petición se valida una sola vez aunque la llamen varios componentes.
 * Lee cookies: quien la use debe estar dentro de <Suspense> (Cache Components).
 */
export const getHost = cache(async (): Promise<Host | null> => {
  // Supabase consulta la hora (vencimiento del token): io() le dice a Next que esto va en cada petición.
  await io();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;
  return { id: claims.sub, email: typeof claims.email === 'string' ? claims.email : '' };
});

/** Igual que getHost, pero si no hay sesión manda a /entrar. */
export async function requireHost(): Promise<Host> {
  const host = await getHost();
  if (!host) redirect('/entrar');
  return host;
}

/**
 * A dónde volver después de entrar. Solo rutas internas del panel:
 * evita que un enlace manipulado (?next=https://otro-sitio) saque a la persona de DEWA.
 */
export function safeNext(next: string | null | undefined): string {
  return next && next.startsWith('/app') && !next.startsWith('//') ? next : '/app';
}
