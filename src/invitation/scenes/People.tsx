type Props = {
  parents: string[];
  godparents: { role: string; names: string }[];
};

/** Adorno: línea dorada con un rombo al centro. */
function Divider() {
  return (
    <div data-reveal="scale" aria-hidden="true" className="mx-auto flex w-40 items-center gap-3 text-accent">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/70" />
      <span className="size-2 rotate-45 border border-accent" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/70" />
    </div>
  );
}

/** Escena 5: padres y padrinos. Las entradas las anima useScrollReveal (atributo data-reveal). */
export function People({ parents, godparents }: Props) {
  if (parents.length === 0 && godparents.length === 0) return null;

  return (
    <section className="scene text-center">
      <div className="card-glass w-full max-w-xl px-6 py-14 sm:px-12">
        {parents.length > 0 && (
          <div>
            <p data-reveal className="eyebrow">
              Mis padres
            </p>
            <ul className="mt-6 space-y-1">
              {parents.map((name) => (
                <li
                  key={name}
                  data-reveal
                  className="font-display text-[clamp(2.4rem,10vw,3.75rem)] leading-[1.15] [text-shadow:0_0_30px_color-mix(in_oklab,var(--c-accent)_35%,transparent)]"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        )}

        {parents.length > 0 && godparents.length > 0 && (
          <div className="my-12">
            <Divider />
          </div>
        )}

        {godparents.length > 0 && (
          <div className="space-y-10">
            {godparents.map((g) => (
              <div key={g.role + g.names}>
                <p data-reveal className="eyebrow">
                  {g.role}
                </p>
                <p data-reveal className="mt-4 font-serif text-[clamp(1.6rem,6.5vw,2.4rem)] leading-tight">
                  {g.names}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
