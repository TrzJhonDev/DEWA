'use client';

import { useActionState } from 'react';
import { joinWaitlist } from './waitlist';
import { EVENT_TYPES, type WaitlistState } from './waitlist-schema';

const field =
  'mt-2 block w-full rounded-xl border border-ink/20 bg-surface px-4 py-3 text-base text-ink placeholder:text-ink/45 ' +
  'focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 aria-[invalid=true]:border-red-300';

export function WaitlistForm() {
  const [state, action, pending] = useActionState(joinWaitlist, { status: 'idle' } as WaitlistState);

  if (state.status === 'ok') {
    return (
      <div role="status" className="rounded-2xl border border-accent/40 bg-surface-2 p-8 text-center">
        <p className="font-serif text-3xl">¡Listo, {state.name}!</p>
        <p className="mt-3 text-ink/80">
          Ya estás en la lista de espera. Te escribiremos antes del lanzamiento con tu precio especial.
        </p>
      </div>
    );
  }

  const errors = state.status === 'error' ? state.fieldErrors : {};
  const values = state.status === 'error' ? state.values : undefined;

  return (
    // `key`: al volver con un error, React vuelve a montar los campos con lo que la persona había escrito.
    <form action={action} noValidate key={state.status === 'error' ? JSON.stringify(values) : 'idle'} className="space-y-5">
      <div>
        <label htmlFor="wl-name" className="text-sm font-semibold">
          Tu nombre
        </label>
        <input
          id="wl-name"
          name="name"
          autoComplete="name"
          required
          maxLength={60}
          defaultValue={values?.name}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'wl-name-error' : undefined}
          className={field}
        />
        {errors.name && <p id="wl-name-error" className="mt-1.5 text-sm text-red-300">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="wl-contact" className="text-sm font-semibold">
          Correo o WhatsApp
        </label>
        <input
          id="wl-contact"
          name="contact"
          autoComplete="email"
          required
          maxLength={120}
          placeholder="tu@correo.com o +51 987 654 321"
          defaultValue={values?.contact}
          aria-invalid={!!errors.contact}
          aria-describedby={errors.contact ? 'wl-contact-error' : 'wl-contact-hint'}
          className={field}
        />
        {errors.contact ? (
          <p id="wl-contact-error" className="mt-1.5 text-sm text-red-300">{errors.contact}</p>
        ) : (
          <p id="wl-contact-hint" className="mt-1.5 text-sm text-ink/70">Solo para avisarte del lanzamiento.</p>
        )}
      </div>

      <div>
        <label htmlFor="wl-event" className="text-sm font-semibold">
          ¿Para qué evento?
        </label>
        <select
          id="wl-event"
          name="eventType"
          required
          defaultValue={values?.eventType || 'xv'}
          aria-invalid={!!errors.eventType}
          aria-describedby={errors.eventType ? 'wl-event-error' : undefined}
          className={field}
        >
          {Object.entries(EVENT_TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errors.eventType && <p id="wl-event-error" className="mt-1.5 text-sm text-red-300">{errors.eventType}</p>}
      </div>

      {/* Campo trampa para bots: fuera de la vista y del lector de pantalla. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="wl-website">No llenar</label>
        <input id="wl-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === 'error' && (
        <p role="alert" className="text-sm text-red-300">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full cursor-pointer rounded-full bg-accent px-6 py-4 font-semibold text-surface transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? 'Guardando…' : 'Quiero mi lugar en la lista'}
      </button>
    </form>
  );
}
