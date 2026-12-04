'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { safeNext } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

export type LoginState =
  | { step: 'email'; error?: string; email?: string }
  | { step: 'code'; email: string; error?: string; resent?: boolean };

const emailSchema = z.email({ error: 'Escribe un correo válido, por ejemplo tu@correo.com' });
// Supabase manda códigos de 6 dígitos (algunos proyectos usan 8): aceptar de 6 a 10.
const codeSchema = z.string().regex(/^\d{6,10}$/, { error: 'El código son solo números (revisa tu correo).' });

/** Dirección de este sitio para los enlaces de regreso (sirve igual en la PC y en el celular por IP). */
async function siteOrigin() {
  const h = await headers();
  return h.get('origin') ?? process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
}

/** Paso 1: manda el correo con el enlace mágico y el código. Si la cuenta no existe, la crea. */
export async function sendLoginEmail(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const raw = String(formData.get('email') ?? '').trim().toLowerCase();
  const parsed = emailSchema.safeParse(raw);
  if (!parsed.success) return { step: 'email', email: raw, error: parsed.error.issues[0].message };

  const next = safeNext(String(formData.get('next') ?? ''));
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data,
    options: {
      shouldCreateUser: true,
      emailRedirectTo: `${await siteOrigin()}/auth/confirm?next=${encodeURIComponent(next)}`,
    },
  });

  if (error) {
    const msg =
      error.status === 429
        ? 'Se enviaron demasiados correos seguidos. Espera unos minutos y vuelve a intentar.'
        : 'No pudimos enviar el correo. Revisa la dirección e intenta de nuevo.';
    console.error('[entrar] signInWithOtp:', error.status, error.code);
    return { step: 'email', email: parsed.data, error: msg };
  }
  return { step: 'code', email: parsed.data, resent: formData.get('resend') === '1' };
}

/** Paso 2 (opcional): escribir el código del correo en lugar de tocar el enlace. */
export async function verifyLoginCode(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = emailSchema.safeParse(String(formData.get('email') ?? '').trim().toLowerCase());
  if (!email.success) return { step: 'email', error: 'Vuelve a escribir tu correo.' };

  const code = codeSchema.safeParse(String(formData.get('code') ?? '').replace(/\s/g, ''));
  if (!code.success) return { step: 'code', email: email.data, error: code.error.issues[0].message };

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ email: email.data, token: code.data, type: 'email' });
  if (error) {
    return { step: 'code', email: email.data, error: 'El código no es correcto o ya venció. Pide uno nuevo.' };
  }
  redirect(safeNext(String(formData.get('next') ?? '')));
}

/** Entrar con Google: Supabase nos da la dirección de Google y volvemos a /auth/confirm con un código. */
export async function signInWithGoogle(formData: FormData) {
  const next = safeNext(String(formData.get('next') ?? ''));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${await siteOrigin()}/auth/confirm?next=${encodeURIComponent(next)}` },
  });
  if (error || !data.url) redirect('/entrar?error=google');
  redirect(data.url);
}

/** Cerrar sesión (se llama desde el panel). */
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/entrar?salio=1');
}
