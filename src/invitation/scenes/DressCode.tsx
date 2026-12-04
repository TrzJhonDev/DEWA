type Props = { label: string; note?: string; colors: string[] };

/** Escena 9: código de vestimenta y colores sugeridos. Entradas con CSS (fade-in-view). */
export function DressCode({ label, note, colors }: Props) {
  return (
    <section className="scene text-center">
      <div className="w-full max-w-md">
        <p className="fade-in-view tracking-[0.3em] text-accent uppercase">Código de vestimenta</p>
        <h2 className="fade-in-view mt-3 font-serif text-title">{label}</h2>
        {note && <p className="fade-in-view mx-auto mt-4 max-w-sm opacity-80">{note}</p>}
        {colors.length > 0 && (
          <div className="fade-in-view mt-8">
            <p className="text-sm tracking-widest uppercase opacity-70">Colores sugeridos</p>
            {/* Decorativos: los colores se describen con el texto de arriba y la nota. */}
            <ul className="mt-4 flex justify-center gap-4" aria-hidden="true">
              {colors.map((c) => (
                <li
                  key={c}
                  className="size-12 rounded-full border border-ink/25 shadow-lg shadow-black/30"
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
