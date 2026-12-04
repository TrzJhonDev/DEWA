'use client';

import { useActionState } from 'react';
import { sendLoginEmail, signInWithGoogle, verifyLoginCode, type LoginState } from './actions';

const field =
  'mt-2 block w-full rounded-xl border border-ink/20 bg-surface/70 px-4 py-3 text-base text-ink placeholder:text-ink/45 transition ' +
  'hover:border-ink/35 focus:border-accent focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--c-accent)_18%,transparent)] focus:outline-none aria-[invalid=true]:border-red-300';

/** codeEnabled: el correo trae código de 6 dígitos (solo con plantilla propia, ver README). */
type Props = { next: string; googleEnabled: boolean; codeEnabled: boolean };

export function LoginForm({ next, googleEnabled, codeEnabled }: Props) {
  const [sent, sendAction, sending] = useActionState(sendLoginEmail, { step: 'email' } as LoginState);
  const [verified, verifyAction, verifying] = useActionState(verifyLoginCode, { step: 'email' } as LoginState);

  // El paso de código empieza cuando el correo salió bien; un error del código mantiene ese paso.
  const codeStep = verified.step === 'code' ? verified : sent.step === 'code' ? sent : null;
  const lostEmail = verified.step === 'email' && verified.error; // el correo del paso 2 no llegó bien

  if (codeStep && !lostEmail) {
    return (
      <div className="enter space-y-6">
        <div role="status" className="text-center">
          <p className="font-serif text-2xl">Revisa tu correo</p>
          <p className="mt-2 text-ink/80">
            Te enviamos un enlace a <strong className="text-ink">{codeStep.email}</strong>.{' '}
            {codeEnabled ? 'Tócalo y entrarás solo.' : 'Ábrelo en este mismo navegador y entrarás solo.'}
          </p>
          {'resent' in codeStep && codeStep.resent && <p className="mt-2 text-sm text-accent">Te mandamos un correo nuevo.</p>}
        </div>

        {codeEnabled && (
        <form action={verifyAction} noValidate className="space-y-4">
          <input type="hidden" name="email" value={codeStep.email} />
          <input type="hidden" name="next" value={next} />
          <div>
            <label htmlFor="login-code" className="text-sm font-semibold">
              ¿Abriste el correo en otro aparato? Escribe el código
            </label>
            <input
              id="login-code"
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]*"
              maxLength={10}
              placeholder="123456"
              aria-invalid={!!codeStep.error}
              aria-describedby={codeStep.error ? 'login-code-error' : undefined}
              className={`${field} text-center font-mono text-2xl tracking-[0.4em]`}
            />
            {codeStep.error && (
              <p id="login-code-error" role="alert" className="mt-1.5 text-sm text-red-300">
                {codeStep.error}
              </p>
            )}
          </div>
          <button type="submit" disabled={verifying} className="btn-gold w-full cursor-pointer px-6 py-4 disabled:cursor-wait disabled:opacity-70">
            {verifying ? 'Revisando…' : 'Entrar con el código'}
          </button>
        </form>
        )}

        <form action={sendAction} className="text-center text-sm text-ink/70">
          <input type="hidden" name="email" value={codeStep.email} />
          <input type="hidden" name="next" value={next} />
          <input type="hidden" name="resend" value="1" />
          ¿No llegó? Revisa en spam o{' '}
          <button type="submit" disabled={sending} className="cursor-pointer text-accent underline underline-offset-4 disabled:opacity-60">
            {sending ? 'enviando…' : 'mándamelo otra vez'}
          </button>
          .
        </form>
      </div>
    );
  }

  const error = lostEmail || (sent.step === 'email' ? sent.error : undefined);

  return (
    <div className="space-y-6">
      <form action={sendAction} noValidate className="space-y-4">
        <input type="hidden" name="next" value={next} />
        <div>
          <label htmlFor="login-email" className="text-sm font-semibold">
            Tu correo
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={120}
            placeholder="tu@correo.com"
            defaultValue={sent.step === 'email' ? sent.email : undefined}
            aria-invalid={!!error}
            aria-describedby={error ? 'login-email-error' : 'login-email-hint'}
            className={field}
          />
          {error ? (
            <p id="login-email-error" role="alert" className="mt-1.5 text-sm text-red-300">
              {error}
            </p>
          ) : (
            <p id="login-email-hint" className="mt-1.5 text-sm text-ink/70">
              Sin contraseñas: te mandamos un enlace para entrar. Si es tu primera vez, se crea tu cuenta.
            </p>
          )}
        </div>
        <button type="submit" disabled={sending} className="btn-gold w-full cursor-pointer px-6 py-4 disabled:cursor-wait disabled:opacity-70">
          {sending ? 'Enviando…' : 'Mándame el enlace'}
        </button>
      </form>

      {googleEnabled && (
        <>
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-ink/50 uppercase" aria-hidden="true">
            <span className="h-px flex-1 bg-ink/15" />o<span className="h-px flex-1 bg-ink/15" />
          </div>
          <form action={signInWithGoogle}>
            <input type="hidden" name="next" value={next} />
            <button type="submit" className="btn-ghost w-full cursor-pointer px-6 py-4">
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.5 12 2.5 6.8 2.5 2.6 6.7 2.6 12s4.2 9.5 9.4 9.5c5.4 0 9-3.8 9-9.2 0-.6-.1-1.1-.2-1.6H12Z" />
              </svg>
              Entrar con Google
            </button>
          </form>
        </>
      )}
    </div>
  );
}
