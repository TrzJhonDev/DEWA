import type { Metadata } from 'next';
import Link from 'next/link';
import { DemoVideo } from '@/landing/DemoVideo';
import { Ambient } from '@/ui/Ambient';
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

/** Animación de entrada al cargar (solo la portada); `d` = retraso en segundos. */
const enter = (d: number) => ({ className: 'enter', style: { '--d': `${d}s` } as React.CSSProperties });

export default function Home() {
  return (
    // isolate: el fondo animado (z-index negativo) queda detrás del contenido
    <div className="brand relative isolate min-h-svh overflow-x-clip">
      <Ambient motif="butterflies" count={3} />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <span className="text-lg font-semibold tracking-[0.35em]">DEWA</span>
        <a href="#lista" className="btn-ghost px-4 py-2 text-sm">
          Lista de espera
        </a>
      </header>

      <main>
        {/* Portada */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pt-14 pb-24 md:grid-cols-[1.1fr_1fr] md:pt-20">
          <div className="text-center md:text-left">
            <p {...enter(0)}>
              <span className="eyebrow md:justify-start md:before:hidden">Invitaciones para XV años</span>
            </p>
            {/* El título no lleva animación de entrada: es lo primero que se pinta (LCP) y debe verse de inmediato */}
            <h1>
              <span className="mt-6 block font-display text-hero leading-[0.98] text-balance">
                Invitaciones que se abren{' '}
                <span className="text-gold shimmer italic">como una película</span>
              </span>
            </h1>
            <p {...enter(0.25)}>
              <span className="mx-auto mt-6 block max-w-xl text-body text-ink/80 md:mx-0">
                Tus invitados reciben un enlace por WhatsApp, tocan el sobre y comienza la función: música, tu nombre,
                tus fotos y la confirmación de asistencia en el mismo lugar.
              </span>
            </p>
            <div
              {...enter(0.4)}
              className="enter mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start"
            >
              <Link href="/demo" className="btn-gold w-full max-w-xs px-8 py-4 sm:w-auto">
                Ver demo
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
              </Link>
              <a href="#lista" className="btn-ghost w-full max-w-xs px-8 py-4 sm:w-auto">
                Unirme a la lista de espera
              </a>
            </div>
          </div>
          <div {...enter(0.3)}>
            <DemoVideo />
          </div>
        </section>

        {/* Beneficios */}
        <section aria-labelledby="beneficios" className="py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow fade-in-view">Por qué DEWA</p>
            <h2
              id="beneficios"
              className="fade-in-view mt-4 text-center font-serif text-title leading-tight text-balance"
            >
              Lo que tus invitados van a recordar
            </h2>
            <ul className="mt-14 grid gap-6 md:grid-cols-3">
              {benefits.map((b, i) => (
                <li
                  key={b.title}
                  className="fade-in-view"
                  // Cascada: cada tarjeta termina de entrar un poco después que la anterior
                  style={{ animationRange: `entry ${i * 12}% entry ${60 + i * 12}%` }}
                >
                  {/* Tarjeta en un div aparte: la animación de entrada fija `translate` y anularía la elevación al pasar el cursor */}
                  <div className="group card-glass card-hover h-full p-8">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="size-14 rounded-2xl border border-accent/40 bg-accent/10 p-3.5 text-accent transition-[rotate,scale,background-color] duration-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-accent/20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {b.icon}
                    </svg>
                    <h3 className="mt-6 font-serif text-2xl leading-snug font-semibold">{b.title}</h3>
                    <p className="mt-3 text-ink/80">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Precio de lanzamiento */}
        <section aria-labelledby="precio" className="px-6 py-24">
          <div className="card-glass fade-in-view relative mx-auto max-w-2xl overflow-hidden px-6 py-14 text-center sm:px-12">
            {/* Resplandor dorado detrás del precio */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-96 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--c-accent)_30%,transparent),transparent_65%)]"
            />
            <p className="eyebrow">Precio de lanzamiento</p>
            {landing.launchPrice !== null ? (
              <h2 id="precio" className="mt-6 font-serif">
                {landing.regularPrice !== null && (
                  <s className="mr-4 align-middle text-3xl text-ink/60">
                    <span className="sr-only">Antes </span>
                    {formatPrice(landing.regularPrice)}
                  </s>
                )}
                <span className="sr-only">Ahora </span>
                <span className="text-gold text-[clamp(4rem,16vw,6rem)] leading-none font-semibold">
                  {formatPrice(landing.launchPrice)}
                </span>{' '}
                <span className="text-lg text-ink/70">{landing.currency}</span>
              </h2>
            ) : (
              <h2 id="precio" className="mt-6 font-serif text-title leading-tight text-balance">
                Precio especial para quien se anote primero
              </h2>
            )}
            <ul className="mx-auto mt-10 max-w-md space-y-4 text-left">
              {landing.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 rounded-full bg-accent/20 p-1 text-accent"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#lista" className="btn-gold mt-10 px-8 py-4">
              Quiero ese precio
            </a>
          </div>
        </section>

        {/* Lista de espera */}
        <section id="lista" aria-labelledby="lista-titulo" className="scroll-mt-6 px-6 py-24">
          <div className="mx-auto max-w-md">
            <p className="eyebrow fade-in-view">Lista de espera</p>
            <h2
              id="lista-titulo"
              className="fade-in-view mt-4 text-center font-serif text-title leading-tight text-balance"
            >
              Aparta tu lugar
            </h2>
            <p className="fade-in-view mt-4 mb-10 text-center text-ink/80">
              Déjanos tus datos y te avisamos cuando abramos, con el precio de lanzamiento.
            </p>
            <div className="card-glass fade-in-view p-6 sm:p-8">
              <WaitlistForm />
            </div>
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
