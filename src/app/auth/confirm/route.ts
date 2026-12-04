import type { EmailOtpType } from '@supabase/supabase-js';
import { NextResponse, type NextRequest } from 'next/server';
import { safeNext } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

const OTP_TYPES: EmailOtpType[] = ['email', 'magiclink', 'signup', 'invite', 'recovery', 'email_change'];

/**
 * Aquí aterrizan los enlaces de los correos y la vuelta de Google.
 *
 * - Correo con plantilla propia: ?token_hash=…&type=email → se verifica en el servidor. Funciona aunque
 *   el correo se abra en otro navegador o en el celular (no depende de nada guardado en el navegador).
 * - Correo con la plantilla por defecto de Supabase, y Google: ?code=… → se cambia por una sesión
 *   (necesita el mismo navegador donde se pidió el enlace).
 *
 * En ambos casos Supabase guarda la sesión en cookies y mandamos a la persona al panel.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const next = safeNext(searchParams.get('next'));
  const tokenHash = searchParams.get('token_hash');
  const type = searchParams.get('type') as EmailOtpType | null;
  const code = searchParams.get('code');

  const supabase = await createClient();
  let ok = false;

  if (tokenHash && type && OTP_TYPES.includes(type)) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    ok = !error;
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
  }

  // Un código fallido puede venir del correo (plantilla por defecto) o de Google: mismo aviso general.
  const target = ok ? next : '/entrar?error=enlace';
  return NextResponse.redirect(new URL(target, request.nextUrl.origin));
}
