import { createBrowserClient } from '@supabase/ssr';
import { publicEnv } from './env';

/**
 * Cliente para componentes del navegador ('use client').
 * Usa la llave pública: solo puede hacer lo que las políticas RLS permitan al usuario con sesión.
 */
export function createClient() {
  const { url, publishableKey } = publicEnv();
  return createBrowserClient(url, publishableKey);
}
