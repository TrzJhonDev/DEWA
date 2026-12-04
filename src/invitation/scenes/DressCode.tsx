type Props = { label: string; note?: string; colors: string[] };

/** Escena 9: código de vestimenta y colores sugeridos. Entradas con data-reveal (useScrollReveal). */
export function DressCode({ label, note, colors }: Props) {
  return (
    <section className="scene text-center">
      <div className="card-glass w-full max-w-md px-7 py-12">
        <div
          data-reveal="scale"
          aria-hidden="true"
          className="mx-auto grid size-16 place-items-center rounded-full border border-accent/50 bg-accent/10 text-accent"
        >
          {/* Moño */}
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
            <path d="M12 12 3 7v10l9-5Zm0 0 9-5v10l-9-5Z" />
            <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          </svg>
        </div>
        <p data-reveal className="eyebrow mt-6">
          Código de vestimenta
        </p>
        <h2 data-reveal className="text-gold mt-4 font-serif text-title">
          {label}
        </h2>
        {note && (
          <p data-reveal className="mx-auto mt-4 max-w-sm text-ink/80">
            {note}
          </p>
        )}
        {colors.length > 0 && (
          <div className="mt-10">
            <p data-reveal className="text-xs tracking-[0.3em] text-ink/70 uppercase">
              Colores sugeridos
            </p>
            {/* Decorativos: los colores se describen con el texto de arriba y la nota. */}
            <ul className="mt-5 flex justify-center gap-5" aria-hidden="true">
              {colors.map((c) => (
                <li
                  key={c}
                  data-reveal="scale"
                  className="size-14 rounded-full border-2 border-ink/30 shadow-[0_10px_25px_-8px_rgb(0_0_0/0.8)] ring-offset-4 ring-offset-surface transition-[scale,box-shadow] duration-300 hover:scale-115 hover:ring-2 hover:ring-accent"
                  style={{ background: c }}
                />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
