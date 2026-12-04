type Props = { note: string; links: { label: string; url: string }[] };

/** Escena 10: mesa de regalos / lluvia de sobres. Los enlaces ya vienen validados como http(s). */
export function Gifts({ note, links }: Props) {
  return (
    <section className="scene text-center">
      <div className="w-full max-w-md">
        <p className="fade-in-view tracking-[0.3em] text-accent uppercase">Regalos</p>
        <p className="fade-in-view mx-auto mt-4 max-w-sm font-serif text-[clamp(1.4rem,6vw,2rem)] leading-snug text-balance">
          {note}
        </p>
        {links.length > 0 && (
          <div className="fade-in-view mt-8 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-accent py-3 text-accent"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
