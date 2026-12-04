'use client';
import { useState } from 'react';

type Props = {
  honoree: string;
  maxCompanions: number;
  /** "AAAA-MM-DD" */
  deadline: string;
  /** Número con lada internacional, sin "+". Si falta, WhatsApp deja elegir el contacto. */
  whatsapp?: string;
};

/** Construye el mensaje de confirmación que se envía por WhatsApp. */
export function rsvpMessage(
  honoree: string,
  f: { name: string; attending: boolean; companions: number; message?: string },
) {
  return [
    `Confirmación para los XV años de ${honoree}`,
    `Nombre: ${f.name}`,
    f.attending ? `Asistiré · Acompañantes: ${f.companions}` : 'No podré asistir',
    f.message ? `Mensaje: ${f.message}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

/** "2027-04-01" → "1 de abril". Se formatea en UTC para que no cambie de día según la zona del celular. */
function formatDeadline(iso: string) {
  return new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(iso));
}

/**
 * Escena 11 (versión demo): el formulario arma un mensaje y abre WhatsApp.
 * En el Paso 3.8 se cambia por un envío a /api/rsvp que guarda en la base de datos.
 */
export function Rsvp({ honoree, maxCompanions, deadline, whatsapp }: Props) {
  const [sent, setSent] = useState(false);
  const [attending, setAttending] = useState<boolean | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const isAttending = f.get('attending') === 'si';
    const text = rsvpMessage(honoree, {
      name: String(f.get('name') ?? '').trim(),
      attending: isAttending,
      companions: isAttending ? Number(f.get('companions') ?? 0) : 0,
      message: String(f.get('message') ?? '').trim() || undefined,
    });

    // Abrir WhatsApp dentro del mismo toque (si no, el navegador puede bloquear la ventana).
    const url = `https://wa.me/${whatsapp ?? ''}?text=${encodeURIComponent(text)}`;
    // (No se pasa 'noopener' a window.open: con esa opción siempre devuelve null y no sabríamos si se bloqueó.)
    const win = window.open(url, '_blank');
    if (win) win.opener = null; // la pestaña de WhatsApp no puede controlar la invitación
    else window.location.href = url; // navegadores internos (Instagram, Facebook) a veces bloquean ventanas nuevas

    setSent(true);
    if (isAttending && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // El confeti se descarga solo cuando hace falta.
      import('canvas-confetti').then(({ default: confetti }) =>
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.7 }, colors: ['#C9A24B', '#E8E1F5', '#FFFFFF'] }),
      );
    }
  }

  const field = 'mt-1 w-full rounded-xl border border-ink/15 bg-ink/10 p-3 text-base text-ink'; // text-base (16 px): evita el zoom automático de iPhone

  return (
    <section className="scene" id="confirmar">
      {sent ? (
        <div className="text-center" role="status">
          <p className="font-display text-[clamp(2.5rem,12vw,4rem)] leading-tight text-accent">¡Gracias!</p>
          <p className="mt-2 font-serif text-[clamp(1.4rem,6vw,2rem)]">Tu respuesta se abrió en WhatsApp.</p>
          <p className="mt-4 text-sm opacity-70">Si no se envió, regresa y toca “Enviar” en el chat.</p>
          <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm text-accent underline">
            Cambiar mi respuesta
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="w-full max-w-md space-y-5">
          <h2 className="text-center font-serif text-title leading-tight">Confirma tu asistencia</h2>
          <p className="text-center opacity-70">Antes del {formatDeadline(deadline)}</p>

          <label className="block">
            Nombre completo
            <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={field} />
          </label>

          <fieldset>
            <legend className="mb-2">¿Asistirás?</legend>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'si', label: 'Sí, ahí estaré' },
                { value: 'no', label: 'No podré' },
              ].map((o) => (
                <label
                  key={o.value}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-ink/15 bg-ink/10 p-3 has-[:checked]:border-accent has-[:checked]:bg-accent/15"
                >
                  <input
                    type="radio"
                    name="attending"
                    value={o.value}
                    required
                    onChange={() => setAttending(o.value === 'si')}
                    className="accent-[var(--c-accent)]"
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>

          {attending !== false && maxCompanions > 0 && (
            <label className="block">
              Acompañantes (además de ti)
              <select name="companions" defaultValue="0" className={field}>
                {Array.from({ length: maxCompanions + 1 }, (_, i) => (
                  <option key={i} value={i} className="bg-surface">
                    {i}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="block">
            Mensaje (opcional)
            <textarea name="message" rows={3} maxLength={500} className={field} />
          </label>

          <button type="submit" className="w-full rounded-full bg-accent py-4 font-semibold text-surface">
            Confirmar por WhatsApp
          </button>
        </form>
      )}
    </section>
  );
}
