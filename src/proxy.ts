import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { hasSupabaseEnv, publicEnv } from '@/lib/supabase/env';

/**
 * Proxy (antes "middleware" en Next.js): corre antes de cada página del panel.
 * Renueva la sesión de Supabase si venció y guarda las cookies nuevas en la respuesta,
 * para que las páginas del servidor siempre vean una sesión válida.
 *
 * Solo corre en las rutas que usan cuenta (ver `config.matcher`): la landing, la demo
 * y las invitaciones públicas no pasan por aquí y siguen siendo estáticas y rápidas.
 */
export async function proxy(request: NextRequest) {
  if (!hasSupabaseEnv()) return NextResponse.next(); // aún sin .env.local: no bloquear el desarrollo

  const { url, publishableKey } = publicEnv();
  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        // Las cookies nuevas van a la petición (para las páginas de esta misma visita)…
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        // …y a la respuesta (para el navegador), junto con los encabezados que pide Supabase (no guardar en caché).
        for (const { name, value, options } of cookiesToSet) response.cookies.set(name, value, options);
        for (const [key, value] of Object.entries(headers ?? {})) response.headers.set(key, value);
      },
    },
  });

  // getClaims valida el token y lo renueva si hace falta. No poner código entre createServerClient y esta línea.
  const { data } = await supabase.auth.getClaims();

  // Sin sesión no se entra al panel. (Cada página vuelve a revisar con requireHost: esto solo ahorra el viaje.)
  if (!data?.claims && request.nextUrl.pathname.startsWith('/app')) {
    const login = new URL('/entrar', request.url);
    login.searchParams.set('next', request.nextUrl.pathname);
    const redirect = NextResponse.redirect(login);
    for (const c of response.cookies.getAll()) redirect.cookies.set(c); // conservar cookies limpiadas por Supabase
    return redirect;
  }

  return response;
}

export const config = {
  // Panel del anfitrión, inicio de sesión y respuestas de Supabase Auth (se crean en los pasos 3.3 y 3.9).
  matcher: ['/app/:path*', '/entrar', '/auth/:path*'],
};
