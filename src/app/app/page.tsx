import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { requireHost } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { signOut } from '@/app/entrar/actions';
import { createDraftEvent } from './actions';
import { SubmitButton } from './SubmitButton';

export const metadata: Metadata = {
  title: 'Mis eventos · DEWA',
  robots: { index: false },
};

const STATUS: Record<string, { label: string; className: string }> = {
  draft: { label: 'Borrador', className: 'border-ink/25 text-ink/75' },
  published: { label: 'Publicada', className: 'border-accent/50 text-accent' },
  archived: { label: 'Archivada', className: 'border-ink/15 text-ink/50' },
};

// Hasta el paso 3.4 (registro de temas) solo existe uno.
const THEME_NAMES: Record<string, string> = { 'midnight-butterflies': 'Mariposas de Medianoche' };

export default function AppHome() {
  return (
    <div className="brand min-h-svh">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
          <Link href="/app" className="text-lg font-semibold tracking-[0.35em]">
            DEWA
          </Link>
          {/* La sesión se lee aquí adentro: el resto de la página se pinta sin esperar */}
          <Suspense fallback={<span className="h-9 w-40 rounded-full bg-ink/10" aria-hidden="true" />}>
            <Account />
          </Suspense>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow justify-start before:hidden">Tu panel</p>
            <h1 className="mt-3 font-serif text-4xl md:text-5xl">Mis eventos</h1>
          </div>
          <form action={createDraftEvent}>
            <SubmitButton pendingLabel="Creando…" className="btn-gold w-full px-6 py-3.5 sm:w-auto">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
              Crear invitación
            </SubmitButton>
          </form>
        </div>

        <Suspense fallback={<ListSkeleton />}>
          <EventList />
        </Suspense>
      </main>
    </div>
  );
}

async function Account() {
  const host = await requireHost();
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="hidden truncate text-sm text-ink/70 sm:inline" title={host.email}>
        {host.email}
      </span>
      <form action={signOut}>
        <SubmitButton pendingLabel="Saliendo…" className="btn-ghost px-4 py-2 text-sm">
          Salir
        </SubmitButton>
      </form>
    </div>
  );
}

async function EventList() {
  await requireHost();
  const supabase = await createClient();
  // RLS: la base solo devuelve los eventos del anfitrión con sesión, aunque no filtremos aquí.
  const { data: events, error } = await supabase
    .from('events')
    .select('id, slug, status, theme_id, event_date, created_at, honoree:content->honoree->>name')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[app] listar eventos:', error.code, error.message);
    return (
      <p role="alert" className="mt-10 rounded-xl border border-red-300/30 bg-red-300/10 px-4 py-3 text-red-200">
        No pudimos cargar tus eventos. Recarga la página.
      </p>
    );
  }

  if (!events.length) {
    return (
      <div className="card-glass mt-10 px-6 py-14 text-center">
        <p className="font-serif text-2xl">Aún no tienes invitaciones</p>
        <p className="mx-auto mt-2 max-w-sm text-ink/75">
          Toca <strong className="text-ink">Crear invitación</strong> para empezar. Podrás editarla todas las veces que
          quieras antes de publicarla.
        </p>
      </div>
    );
  }

  const fmt = new Intl.DateTimeFormat('es', { dateStyle: 'medium' });

  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((e) => {
        const status = STATUS[e.status] ?? STATUS.draft;
        return (
          <li key={e.id} className="card-glass card-hover p-5">
            <div className="flex items-start justify-between gap-3">
              <p className="font-serif text-xl leading-tight">{e.honoree || 'Invitación sin nombre'}</p>
              <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${status.className}`}>{status.label}</span>
            </div>
            <p className="mt-1 text-sm text-ink/70">XV años · {THEME_NAMES[e.theme_id] ?? e.theme_id}</p>
            <p className="mt-4 text-xs text-ink/55">
              {e.event_date ? `Evento: ${fmt.format(new Date(e.event_date))}` : `Creada el ${fmt.format(new Date(e.created_at))}`}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

function ListSkeleton() {
  return (
    <div aria-hidden="true" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-32 rounded-2xl bg-ink/[0.06]" />
      ))}
    </div>
  );
}
