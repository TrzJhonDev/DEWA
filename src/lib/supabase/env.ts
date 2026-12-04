/**
 * Variables de Supabase (ver .env.example).
 *
 * Se leen al usarse, no al importar: así la landing y la demo compilan y funcionan aunque todavía
 * no exista el archivo .env.local. Si falta una variable, el error explica qué poner y dónde.
 */
function required(name: string, value: string | undefined) {
  if (!value) {
    throw new Error(
      `Falta la variable ${name}. Cópiala desde Supabase (Project Settings → API Keys) a .env.local y reinicia "npm run dev".`,
    );
  }
  return value;
}

/** URL y llave pública: pueden llegar al navegador (la seguridad la ponen las políticas RLS de la base). */
export function publicEnv() {
  return {
    // Escrito completo (process.env.NEXT_PUBLIC_…): Next.js solo inserta en el navegador las variables así escritas.
    url: required('NEXT_PUBLIC_SUPABASE_URL', process.env.NEXT_PUBLIC_SUPABASE_URL),
    publishableKey: required('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
  };
}

/** ¿Ya está configurado Supabase? (para avisar en lugar de fallar en páginas que lo necesitan) */
export function hasSupabaseEnv() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}
