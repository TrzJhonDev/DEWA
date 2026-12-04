import Link from 'next/link';

/** Escena 12: despedida, firma y el enlace "Crea la tuya" (el motor de crecimiento de DEWA). */
export function Closing({ name }: { name: string }) {
  return (
    <section className="scene text-center">
      <div className="flex min-h-[70svh] flex-col items-center justify-between">
        <div className="my-auto">
          <p className="fade-in-view tracking-[0.3em] text-accent uppercase">Te espero</p>
          <p className="fade-in-view mt-4 font-display text-[clamp(3rem,15vw,6rem)] leading-none text-balance">{name}</p>
          <div className="fade-in-view mx-auto mt-8 h-px w-24 bg-accent/60" aria-hidden="true" />
        </div>
        {/* Sin `opacity` en el pie: apagaría también el enlace y bajaría su contraste. */}
        <footer className="pb-4 text-sm text-ink/70">
          Hecho con <span className="font-semibold tracking-[0.2em]">DEWA</span> ·{' '}
          <Link href="/" className="text-accent underline underline-offset-4">
            Crea la tuya
          </Link>
        </footer>
      </div>
    </section>
  );
}
