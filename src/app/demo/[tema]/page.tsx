import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { demoContentFor } from '@/invitation/content.example';
import { Invitation } from '@/invitation/Invitation';
import { themeIds, themes, type ThemeId } from '@/invitation/themes/registry';

/** Una página por plantilla, generada al compilar: /demo/jardin-de-rosas, /demo/esmeralda-real… */
export function generateStaticParams() {
  return themeIds.map((tema) => ({ tema }));
}

// Toda la página depende del tema de la URL (no hay una parte común que mostrar antes).
// Cada tema ya se genera completo al compilar, así que abrir el enlace es inmediato igual.
export const instant = false;

const isTheme =(id: string): id is ThemeId => id in themes;

export async function generateMetadata({ params }: PageProps<'/demo/[tema]'>): Promise<Metadata> {
  const { tema } = await params;
  if (!isTheme(tema)) return {};
  return {
    title: `Demo · ${themes[tema].name} · DEWA`,
    description: themes[tema].description,
  };
}

export default async function DemoThemePage({ params }: PageProps<'/demo/[tema]'>) {
  const { tema } = await params;
  if (!isTheme(tema)) notFound();
  return <Invitation content={demoContentFor(tema)} />;
}
