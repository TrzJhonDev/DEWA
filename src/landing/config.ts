/**
 * Datos comerciales de la landing. Cámbialos aquí, no en los componentes.
 *
 * `launchPrice`: precio de lanzamiento en la moneda indicada (número entero, sin símbolo).
 * Mientras sea `null`, la landing no muestra cifra y ofrece precio especial a la lista de espera.
 */
export const landing = {
  launchPrice: 45 as number | null,
  /** Precio normal, para mostrarlo tachado junto al de lanzamiento (opcional). */
  regularPrice: 69 as number | null,
  /** Dólares: la moneda que se entiende en todos los países de la región. */
  currency: 'USD',
  /** Qué incluye el precio de lanzamiento. */
  includes: [
    'Plantilla Mariposas de Medianoche con tus datos, fotos y música',
    'Confirmación de asistencia directo a tu WhatsApp',
    'Imagen de vista previa al compartir el enlace',
    'Cambios de datos sin costo hasta el día del evento',
  ],
} as const;

export function formatPrice(amount: number) {
  return new Intl.NumberFormat('es-419', {
    style: 'currency',
    currency: landing.currency,
    currencyDisplay: 'narrowSymbol', // "$45", no "US$45": el código USD ya se muestra al lado
    maximumFractionDigits: 0,
  }).format(amount);
}
