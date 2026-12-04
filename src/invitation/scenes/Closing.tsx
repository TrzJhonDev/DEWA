import Link from 'next/link';

/** Escena 12: despedida, firma y el enlace "Crea la tuya" (el motor de crecimiento de DEWA). */
export function Closing({ name }: { name: string }) {
  return (
    <section className="scene text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[40%] left-1/2 -z-10 size-[min(120vw,46rem)] -translate-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--c-glow)_45%,transparent),transparent_62%)]"
      />
      <div className="flex min-h-[75svh] flex-col items-center justify-between">
        <div className="my-auto">
          <p data-reveal className="eyebrow">
            Te espero
          </p>
          {/* Nombre dorado con un brillo que lo recorre despacio */}
          <p
            data-reveal
            className="text-gold shimmer mt-6 px-[0.3em] honoree-name font-display text-[length:calc(var(--name-scale,1)*clamp(3.5rem,17vw,7.5rem))] leading-[1.2] text-balance"
          >
            {name}
          </p>
          <div data-reveal="scale" aria-hidden="true" className="mx-auto mt-8 flex w-44 items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/70" />
            <span className="size-2 rotate-45 border border-accent" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/70" />
          </div>
        </div>
        {/* Sin `opacity` en el pie: apagaría también el enlace y bajaría su contraste. */}
        <footer className="pb-4 text-sm text-ink/70">
          Hecho con <span className="font-semibold tracking-[0.2em]">DEWA</span> ·{' '}
          <Link href="/" className="text-accent underline underline-offset-4 transition hover:text-ink">
            Crea la tuya
          </Link>
        </footer>
      </div>
    </section>
  );
}
