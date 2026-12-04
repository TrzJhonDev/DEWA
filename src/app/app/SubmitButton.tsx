'use client';

import { useFormStatus } from 'react-dom';

/** Botón de formulario que se desactiva y cambia de texto mientras la acción corre. */
export function SubmitButton({
  children,
  pendingLabel,
  className = '',
}: {
  children: React.ReactNode;
  pendingLabel: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`${className} cursor-pointer disabled:cursor-wait disabled:opacity-70`}>
      {pending ? pendingLabel : children}
    </button>
  );
}
