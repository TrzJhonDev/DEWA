type Props = {
  parents: string[];
  godparents: { role: string; names: string }[];
};

/** Escena 5: padres y padrinos. Entradas simples con CSS (fade-in-view), sin JavaScript. */
export function People({ parents, godparents }: Props) {
  if (parents.length === 0 && godparents.length === 0) return null;

  return (
    <section className="scene text-center">
      <div className="w-full max-w-md space-y-12">
        {parents.length > 0 && (
          <div>
            <p className="fade-in-view tracking-[0.3em] text-accent uppercase">Mis padres</p>
            <ul className="mt-4 space-y-1">
              {parents.map((name) => (
                <li key={name} className="fade-in-view font-serif text-[clamp(1.6rem,7vw,2.5rem)] leading-tight">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        )}

        {parents.length > 0 && godparents.length > 0 && (
          <div className="fade-in-view mx-auto h-px w-24 bg-accent/60" aria-hidden="true" />
        )}

        {godparents.length > 0 && (
          <div className="space-y-8">
            {godparents.map((g) => (
              <div key={g.role + g.names}>
                <p className="fade-in-view tracking-[0.3em] text-accent uppercase">{g.role}</p>
                <p className="fade-in-view mt-3 font-serif text-[clamp(1.4rem,6vw,2.1rem)] leading-tight">{g.names}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
