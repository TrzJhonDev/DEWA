type Props = { note: string; links: { label: string; url: string }[] };

/** Escena 10: mesa de regalos / lluvia de sobres. Los enlaces ya vienen validados como http(s). */
export function Gifts({ note, links }: Props) {
  return (
    <section className="scene text-center">
      <div className="w-full max-w-md">
        <div
          data-reveal="scale"
          aria-hidden="true"
          className="mx-auto grid size-16 place-items-center rounded-full border border-accent/50 bg-accent/10 text-accent"
        >
          {/* Regalo */}
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
            <rect x="3" y="9" width="18" height="12" rx="1.5" />
            <path d="M2.5 9h19M12 9v12M12 9C9 9 7 7.5 7.5 5.5S11 5 12 9Zm0 0c3 0 5-1.5 4.5-3.5S13 5 12 9Z" />
          </svg>
        </div>
        <p data-reveal className="eyebrow mt-6">
          Regalos
        </p>
        <p data-reveal className="mx-auto mt-5 max-w-sm font-serif text-[clamp(1.5rem,6vw,2.1rem)] leading-snug text-balance">
          {note}
        </p>
        {links.length > 0 && (
          <div className="mt-9 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.url}
                data-reveal
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost py-3.5"
              >
                {l.label}
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
