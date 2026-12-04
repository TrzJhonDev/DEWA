import type { Metadata } from 'next';
import Link from 'next/link';
import { DemoVideo } from '@/landing/DemoVideo';
import { WaitlistForm } from '@/landing/WaitlistForm';
import { formatPrice, landing } from '@/landing/config';

export const metadata: Metadata = {
  title: 'DEWA · Invitaciones que se abren como una película',
  description:
    'Invitaciones digitales para XV años: sobre que se abre en 3D, música, fotos y confirmación de asistencia por WhatsApp.',
};

const benefits = [
  {
    title: 'Impacta desde el primer toque',
    text: 'Un sobre que se abre en 3D, tu música y tu nombre apareciendo letra por letra. Se siente como el inicio de una película.',
    icon: (
      <path d="M4 7.5 12 13l8-5.5M5 5h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
    ),
  },
  {
    title: 'Confirma asistencia sin perseguir a nadie',
    text: 'Cada invitado responde en segundos y te llega un mensaje de WhatsApp con su nombre y cuántos acompañantes lleva.',
    icon: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  },
  {
    title: 'Se comparte por WhatsApp',
    text: 'Un solo enlace con imagen de vista previa. Abre en cualquier celular, sin descargar nada.',
    icon: (
      <path d="M8.5 13.5 15.5 17M15.5 7 8.5 10.5M18 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18 20.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    ),
  },
];

const cta =
  'inline-flex w-full max-w-xs sm:w-auto items-center justify-center rounded-full px-7 py-3.5 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

export default function Home() {
  return (
    <div className="brand min-h-svh">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <span className="text-lg font-semibold tracking-[0.35em]">DEWA</span>
        <a href="#lista" className="text-sm text-accent underline-offset-4 hover:underline">
          Lista de espera
        </a>
      </header>

      <main>
        {/* Portada */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-12 pb-20 md:grid-cols-[1.1fr_1fr] md:pt-20">
          <div className="text-center md:text-left">
            <p className="text-sm tracking-[0.3em] text-accent uppercase">Invitaciones para XV años</p>
            <h1 className="mt-5 font-display text-hero leading-[0.95] text-balance">
              Invitaciones que se abren como una película
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-body text-ink/80 md:mx-0">
              Tus invitados reciben un enlace por WhatsApp, tocan el sobre y comienza la función: música, tu nombre,
              tus fotos y la confirmación de asistencia en el mismo lugar.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link href="/demo" className={`${cta} bg-accent text-surface hover:brightness-110`}>
                Ver demo
              </Link>
              <a href="#lista" className={`${cta} border border-ink/25 hover:border-accent hover:text-accent`}>
                Unirme a la lista de espera
              </a>
            </div>
          </div>
          <DemoVideo />
        </section>

        {/* Beneficios */}
        <section aria-labelledby="beneficios" className="bg-surface-2/60 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 id="beneficios" className="text-center font-serif text-title leading-tight text-balance">
              Lo que tus invitados van a recordar
            </h2>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {benefits.map((b) => (
                <li key={b.title} className="rounded-2xl border border-ink/10 bg-surface p-7">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-11 rounded-full bg-accent/15 p-2.5 text-accent"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {b.icon}
                  </svg>
                  <h3 className="mt-5 font-serif text-2xl leading-snug font-semibold">{b.title}</h3>
                  <p className="mt-3 text-ink/80">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Precio de lanzamiento */}
        <section aria-labelledby="precio" className="mx-auto max-w-3xl px-6 py-20 text-center">
          <p className="text-sm tracking-[0.3em] text-accent uppercase">Precio de lanzamiento</p>
          {landing.launchPrice !== null ? (
            <h2 id="precio" className="mt-4 font-serif text-title">
              {landing.regularPrice !== null && (
                <s className="mr-3 align-middle text-[0.6em] text-ink/60">
                  <span className="sr-only">Antes </span>
                  {formatPrice(landing.regularPrice)}
                </s>
              )}
              <span className="sr-only">Ahora </span>
              {formatPrice(landing.launchPrice)} <span className="text-lg text-ink/70">{landing.currency}</span>
            </h2>
          ) : (
            <h2 id="precio" className="mt-4 font-serif text-title leading-tight text-balance">
              Precio especial para quien se anote primero
            </h2>
          )}
          <ul className="mx-auto mt-8 max-w-lg space-y-3 text-left">
            {landing.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Lista de espera */}
        <section id="lista" aria-labelledby="lista-titulo" className="scroll-mt-6 bg-surface-2/60 px-6 py-20">
          <div className="mx-auto max-w-md">
            <h2 id="lista-titulo" className="text-center font-serif text-title leading-tight text-balance">
              Aparta tu lugar
            </h2>
            <p className="mt-4 mb-10 text-center text-ink/80">
              Déjanos tus datos y te avisamos cuando abramos, con el precio de lanzamiento.
            </p>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <footer className="px-6 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-center text-sm text-ink/70">
        <p>
          <span className="font-semibold tracking-[0.3em] text-ink">DEWA</span> · de <i>da&apos;wa</i> (
          <span lang="ar">دعوة</span>), &ldquo;invitación&rdquo; en árabe.
        </p>
      </footer>
    </div>
  );
}
