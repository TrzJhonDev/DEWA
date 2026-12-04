import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { getHost, safeNext } from '@/lib/auth';
import { Ambient } from '@/ui/Ambient';
import { LoginForm } from './LoginForm';

export const metadata: Metadata = {
  title: 'Entrar · DEWA',
  description: 'Entra a tu panel para crear y administrar tus invitaciones.',
  robots: { index: false },
};

const NOTICES: Record<string, string> = {
  enlace: 'Ese enlace no funcionó: ya se usó, venció o se abrió en otro navegador. Pide uno nuevo aquí abajo.',
  google: 'No se pudo entrar con Google. Intenta de nuevo o usa tu correo.',
};

export default function EntrarPage({ searchParams }: PageProps<'/entrar'>) {
  return (
    <div className="brand relative isolate flex min-h-svh flex-col overflow-x-clip">
      <Ambient motif="butterflies" count={2} />

      <header className="mx-auto w-full max-w-6xl px-6 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <Link href="/" className="text-lg font-semibold tracking-[0.35em]">
          DEWA
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center">
            <p className="eyebrow">Tu panel</p>
            <h1 className="mt-4 font-display text-[clamp(2.75rem,10vw,3.75rem)] leading-none">Hola</h1>
            <p className="mt-3 text-ink/80">Entra para crear tu invitación y ver quién confirmó.</p>
          </div>

          <div className="card-glass mt-8 p-6 sm:p-8">
            {/* Lee la sesión y la URL: va dentro de Suspense para que lo demás cargue al instante */}
            <Suspense fallback={<FormSkeleton />}>
              <LoginArea searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}

async function LoginArea({ searchParams }: Pick<PageProps<'/entrar'>, 'searchParams'>) {
  const params = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const next = safeNext(one(params.next));

  if (await getHost()) redirect(next); // ya tiene sesión: directo al panel

  const notice = NOTICES[one(params.error) ?? ''];
  const leftMsg = one(params.salio) === '1';

  return (
    <>
      {notice && (
        <p role="alert" className="mb-5 rounded-xl border border-red-300/30 bg-red-300/10 px-4 py-3 text-sm text-red-200">
          {notice}
        </p>
      )}
      {leftMsg && (
        <p role="status" className="mb-5 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm">
          Cerraste sesión. ¡Hasta pronto!
        </p>
      )}
      <LoginForm
        next={next}
        googleEnabled={process.env.NEXT_PUBLIC_AUTH_GOOGLE === '1'}
        codeEnabled={process.env.NEXT_PUBLIC_AUTH_EMAIL_CODE === '1'}
      />
    </>
  );
}

function FormSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-4">
      <div className="h-4 w-24 rounded bg-ink/10" />
      <div className="h-12 rounded-xl bg-ink/10" />
      <div className="h-14 rounded-full bg-accent/25" />
    </div>
  );
}
