# Guía paso a paso: Telón, invitaciones cinematográficas

> **Qué es este documento:** la guía práctica para construir el proyecto de principio a fin. Cada paso dice **qué haces**, **qué aprendes**, **el código base** y **cuándo está terminado**.
>
> **Documento complementario:** `plan-maestro-invitaciones-cinematograficas.md` (visión, mercado, precios, riesgos).
>
> **Versión:** 1.0 · diciembre de 2026

---

## Cómo usar esta guía

- Sigue los pasos **en orden**. Cada uno se apoya en el anterior.
- Haz un **commit de Git al terminar cada paso** (el mensaje sugerido está al final de cada uno).
- No pases al siguiente paso hasta cumplir el **"Listo cuando"**.
- Las secciones **"Aprende"** dicen qué estudiar justo antes de ese paso, ni más ni menos.
- Prueba siempre en **tu celular real**, no solo en el navegador de la computadora.

### Mapa general

| Parte | Pasos | Duración | Resultado |
|---|---|---|---|
| **Parte 0. Preparación** | 0.1 – 0.4 | 1–2 días | Herramientas, cuentas y diseño listos |
| **Parte 1. Invitación demo** | 1.1 – 1.13 | 2 semanas | "Mariposas de Medianoche" publicada |
| **Parte 2. Validación** | 2.1 – 2.4 | 2 semanas | 5 ventas o 30 personas en lista de espera |
| **Parte 3. Plataforma (MVP)** | 3.1 – 3.14 | 8 semanas | Autoservicio con pagos |
| **Parte 4. Lanzamiento** | 4.1 – 4.4 | 1 semana | Abierto al público |
| **Parte 5. Después del MVP** | — | Continuo | Bodas, otros eventos, regalos |

> **Idea clave:** la demo de la Parte 1 **no se tira**. Se construye desde el inicio con datos separados del diseño, para que en la Parte 3 se convierta en la primera plantilla de la plataforma.

---

# PARTE 0. Preparación

## Paso 0.1: Instalar las herramientas

| Herramienta | Para qué |
|---|---|
| **Node.js 22 LTS o superior** | Ejecutar el proyecto |
| **pnpm** (`npm i -g pnpm`) o npm | Gestor de paquetes |
| **Git** + cuenta de **GitHub** | Control de versiones |
| **VS Code** o Cursor | Editor; extensiones: Tailwind CSS IntelliSense, ESLint, Prettier o Biome |
| **Google Chrome** | DevTools (panel Performance) |
| **Un Android de gama media** | Probar rendimiento real; con cable USB para depuración remota (`chrome://inspect`) |
| **Figma** (gratis) | Diseño |

**Listo cuando:** `node -v` muestra 22 o superior y `git --version` funciona.

## Paso 0.2: Crear las cuentas (todas gratis al inicio)

- [ ] **Vercel** (hosting), conectado a GitHub.
- [ ] **Supabase** (base de datos, autenticación y archivos). Se usa desde la Parte 3.
- [ ] **Mercado Pago Developers** (pagos). Desde la Parte 3.
- [ ] **Resend** (correos). Desde la Parte 3.
- [ ] Dominio: compra uno corto (ej. `telon.lat` o similar) después de verificar que la marca está libre.

## Paso 0.3: Reunir los recursos de la demo

| Recurso | Dónde | Cuidado |
|---|---|---|
| Tipografías | Google Fonts: una serif elegante (*Cormorant Garamond*, *Playfair Display*) + una sans (*Inter*, *Manrope*) + una caligráfica (*Great Vibes*, *Pinyon Script*) | Licencia OFL: uso comercial permitido |
| Fotos de ejemplo | Unsplash o Pexels (busca "quinceañera", "vestido de gala", "salón de fiestas") | Para la demo; en ventas reales se usan las fotos del cliente |
| Música | Biblioteca con **licencia comercial para web** | Guarda captura o PDF de la licencia. No uses canciones comerciales |
| Ilustraciones (mariposas, flores, sello) | Hazlas tú en Figma, o compra con licencia comercial | Anota la licencia de cada recurso en `assets/LICENCIAS.md` |

## Paso 0.4: Diseñar en Figma (móvil primero)

1. Crea un frame de **390 × 844** (iPhone 13/14) y otro de **360 × 800** (Android común).
2. Arma un **moodboard**: paleta (azul medianoche, dorado, lila), texturas (papel, brillo), referencias de Awwwards y Codrops.
3. Diseña **cada escena como un fotograma** (pantalla completa):

| # | Escena | Qué se ve |
|---|---|---|
| 1 | Sobre | Sobre cerrado, sello de lacre, "Toca para abrir" |
| 2 | Revelación | "Mis XV años", nombre grande en caligráfica |
| 3 | Cuenta regresiva | Días · horas · minutos · segundos |
| 4 | Historia | 4 fotos con frases cortas |
| 5 | Padres y padrinos | Nombres |
| 6 | Ceremonia | Iglesia, hora, botones de mapa |
| 7 | Recepción | Salón, hora, botones de mapa |
| 8 | Itinerario | Línea de tiempo: misa, recepción, vals, cena, baile |
| 9 | Vestimenta | Formal; colores sugeridos |
| 10 | Regalos | Mesa de regalos / lluvia de sobres |
| 11 | Confirmación | Formulario |
| 12 | Cierre | "Te espero", firma "Hecho con Telón" |

4. Define los **tokens de diseño**: colores, tipografías, tamaños (con `clamp()`), espacios, radios.

**Listo cuando:** tienes las 12 escenas en Figma y una hoja de tokens.

---

# PARTE 1. La invitación demo "Mariposas de Medianoche"

## Paso 1.1: Crear el proyecto

```bash
npx create-next-app@latest telon --ts --eslint --tailwind --app --src-dir --import-alias "@/*"
cd telon
npm i gsap @gsap/react lenis zod canvas-confetti
npm i -D @types/canvas-confetti
git init && git add . && git commit -m "chore: proyecto inicial"
```

> GSAP y **todos sus plugins** (SplitText, DrawSVG, MorphSVG, etc.) son gratuitos desde la versión 3.13, incluso para uso comercial. Vienen en el mismo paquete `gsap`.

### Estructura de carpetas

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # (luego será la landing)
│   └── demo/page.tsx               # la invitación demo
├── invitation/
│   ├── Invitation.tsx              # arma todas las escenas en orden
│   ├── content.example.ts          # datos de la demo (separados del diseño)
│   ├── schema.ts                   # tipos con Zod
│   ├── motion/
│   │   ├── gsap.ts                 # registro de plugins
│   │   ├── SmoothScroll.tsx        # Lenis + ScrollTrigger
│   │   └── useReducedMotion.ts
│   ├── audio/MusicPlayer.tsx
│   ├── scenes/
│   │   ├── Envelope.tsx
│   │   ├── Reveal.tsx
│   │   ├── Countdown.tsx
│   │   ├── Story.tsx
│   │   ├── People.tsx
│   │   ├── Venue.tsx
│   │   ├── Itinerary.tsx
│   │   ├── DressCode.tsx
│   │   ├── Gifts.tsx
│   │   ├── Rsvp.tsx
│   │   └── Closing.tsx
│   └── themes/midnight-butterflies/
│       ├── theme.css               # variables CSS del tema
│       └── assets/                 # SVG, texturas
public/
└── demo/                           # fotos y música de la demo
```

**Aprende:** estructura de un proyecto Next.js con App Router; diferencia entre Server y Client Components (`'use client'`).

**Listo cuando:** `npm run dev` abre `http://localhost:3000`.
**Commit:** `chore: estructura de carpetas`

---

## Paso 1.2: Separar los datos del diseño

Este paso es lo que permite convertir la demo en plataforma más adelante.

```ts
// src/invitation/schema.ts
import { z } from 'zod';

export const Venue = z.object({
  kind: z.enum(['ceremony', 'reception']),
  title: z.string(),
  name: z.string(),
  address: z.string(),
  time: z.string(),            // "18:00"
  lat: z.number(),
  lng: z.number(),
});

export const InvitationContent = z.object({
  eventType: z.literal('xv'),
  themeId: z.string(),
  honoree: z.object({ name: z.string().max(40), phrase: z.string().max(160) }),
  date: z.string(),            // ISO con zona: "2027-04-17T18:00:00-06:00"
  parents: z.array(z.string()).max(4),
  godparents: z.array(z.object({ role: z.string(), names: z.string() })).max(8),
  story: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().max(120) })).max(8),
  venues: z.array(Venue).min(1),
  itinerary: z.array(z.object({ time: z.string(), label: z.string() })).max(10),
  dressCode: z.object({ label: z.string(), note: z.string().optional(), colors: z.array(z.string()).max(5) }).optional(),
  gifts: z.object({ note: z.string(), links: z.array(z.object({ label: z.string(), url: z.string().url() })) }).optional(),
  rsvp: z.object({ deadline: z.string(), maxCompanions: z.number().min(0).max(10) }),
  music: z.object({ src: z.string(), title: z.string() }).optional(),
});

export type InvitationContent = z.infer<typeof InvitationContent>;
```

```ts
// src/invitation/content.example.ts
import type { InvitationContent } from './schema';

export const demoContent: InvitationContent = {
  eventType: 'xv',
  themeId: 'midnight-butterflies',
  honoree: { name: 'Valentina', phrase: 'Hay momentos que se esperan toda la vida. Este es el mío.' },
  date: '2027-04-17T18:00:00-06:00',
  parents: ['Laura Méndez', 'Ricardo Torres'],
  godparents: [{ role: 'Padrinos de honor', names: 'Ana y Jorge Ruiz' }],
  story: [
    { src: '/demo/foto-1.jpg', alt: 'Valentina de niña', caption: 'Ayer soñaba con este día…' },
    { src: '/demo/foto-2.jpg', alt: 'Valentina riendo', caption: '…hoy lo celebro con quienes más quiero.' },
    { src: '/demo/foto-3.jpg', alt: 'Valentina con su vestido', caption: 'Quince años de historias.' },
    { src: '/demo/foto-4.jpg', alt: 'Valentina y su familia', caption: 'Y las mejores están por venir.' },
  ],
  venues: [
    { kind: 'ceremony', title: 'Misa de acción de gracias', name: 'Parroquia de San Juan', address: 'Av. Principal 123', time: '17:00', lat: 19.4326, lng: -99.1332 },
    { kind: 'reception', title: 'Recepción', name: 'Salón Los Candiles', address: 'Calle Jardín 45', time: '19:00', lat: 19.4361, lng: -99.1415 },
  ],
  itinerary: [
    { time: '17:00', label: 'Misa' },
    { time: '19:00', label: 'Recepción' },
    { time: '20:00', label: 'Vals' },
    { time: '21:00', label: 'Cena' },
    { time: '22:00', label: '¡A bailar!' },
  ],
  dressCode: { label: 'Formal', note: 'El color lila está reservado para la quinceañera', colors: ['#0B1026', '#C9A24B', '#E8E1F5'] },
  gifts: { note: 'Tu presencia es mi mejor regalo. Si deseas obsequiarme algo:', links: [{ label: 'Mesa de regalos', url: 'https://example.com' }] },
  rsvp: { deadline: '2027-04-01', maxCompanions: 2 },
  music: { src: '/demo/musica.mp3', title: 'Vals de medianoche' },
};
```

**Regla:** ningún componente de escena escribe un texto fijo. Todo sale de `content`.

**Listo cuando:** `InvitationContent.parse(demoContent)` no lanza errores.
**Commit:** `feat: esquema de contenido y datos de la demo`

---

## Paso 1.3: Tema visual con variables CSS

```css
/* src/invitation/themes/midnight-butterflies/theme.css */
.theme-midnight-butterflies {
  --c-bg: #0b1026;
  --c-bg-2: #141a3a;
  --c-ink: #f4efe6;
  --c-accent: #c9a24b;
  --c-soft: #e8e1f5;
  --f-display: 'Pinyon Script', cursive;
  --f-serif: 'Cormorant Garamond', serif;
  --f-sans: 'Manrope', system-ui, sans-serif;
  --fs-hero: clamp(3.5rem, 18vw, 9rem);
  --fs-title: clamp(2rem, 8vw, 4rem);
  --fs-body: clamp(1rem, 4vw, 1.25rem);

  background: var(--c-bg);
  color: var(--c-ink);
  font-family: var(--f-sans);
}

.scene {
  min-height: 100svh;              /* svh: no salta con la barra del navegador móvil */
  display: grid;
  place-items: center;
  padding: max(1.5rem, env(safe-area-inset-top)) 1.5rem max(1.5rem, env(safe-area-inset-bottom));
  position: relative;
  overflow: clip;
}
```

Carga las fuentes con `next/font/google` en `layout.tsx` (evita saltos de diseño y las sirve desde tu dominio).

**Aprende:** variables CSS, `clamp()`, unidades `svh`/`dvh`, `env(safe-area-inset-*)`.

**Listo cuando:** cambiar `--c-accent` cambia el dorado en toda la invitación.
**Commit:** `feat: tema Mariposas de Medianoche`

---

## Paso 1.4: Motor de movimiento (GSAP + Lenis)

**Aprende antes:** GSAP básico (`to`, `from`, `timeline`), ScrollTrigger (`trigger`, `start`, `end`, `scrub`, `pin`), el hook `useGSAP` de `@gsap/react`.

```ts
// src/invitation/motion/gsap.ts
'use client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);

export { gsap, ScrollTrigger, SplitText, useGSAP };
```

```tsx
// src/invitation/motion/SmoothScroll.tsx
'use client';
import Lenis from 'lenis';
import { createContext, useContext, useEffect, useState } from 'react';
import { gsap, ScrollTrigger } from './gsap';

const LenisCtx = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisCtx);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    // Con movimiento reducido usamos el scroll nativo
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const l = new Lenis({ lerp: 0.09 });
    l.on('scroll', ScrollTrigger.update);           // ScrollTrigger se entera de cada movimiento
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);                          // un solo reloj para todo
    gsap.ticker.lagSmoothing(0);
    setLenis(l);

    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
    };
  }, []);

  return <LenisCtx.Provider value={lenis}>{children}</LenisCtx.Provider>;
}
```

```ts
// src/invitation/motion/useReducedMotion.ts
'use client';
import { useEffect, useState } from 'react';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}
```

**Listo cuando:** con varias secciones de prueba, el scroll se siente suave en computadora y celular.
**Commit:** `feat: scroll suave con Lenis sincronizado con ScrollTrigger`

---

## Paso 1.5: Escena 1, el sobre y la música

Es el momento más importante: **el toque que abre el sobre también desbloquea la música**, porque los navegadores no permiten reproducir audio hasta que el usuario interactúa.

**Aprende antes:** CSS 3D (`perspective`, `transform-style: preserve-3d`, `backface-visibility`, `rotateX`), timelines de GSAP con posiciones (`'<'`, `'-=0.4'`).

### Reproductor de música

```tsx
// src/invitation/audio/MusicPlayer.tsx
'use client';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

export type MusicHandle = { start: () => Promise<void> };

export const MusicPlayer = forwardRef<MusicHandle, { src: string; title: string }>(
  function MusicPlayer({ src, title }, ref) {
    const audio = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);
    const [visible, setVisible] = useState(false);

    useImperativeHandle(ref, () => ({
      async start() {
        setVisible(true);
        const a = audio.current;
        if (!a) return;
        a.volume = 0.7; // nota: en iPhone el volumen no se puede cambiar por código
        try {
          await a.play();
          setPlaying(true);
        } catch {
          setPlaying(false); // el botón visible permite activarla manualmente
        }
      },
    }));

    // Pausar al cambiar de pestaña o bloquear el celular
    useEffect(() => {
      const onVis = () => {
        const a = audio.current;
        if (!a) return;
        if (document.hidden) a.pause();
        else if (playing) a.play().catch(() => {});
      };
      document.addEventListener('visibilitychange', onVis);
      return () => document.removeEventListener('visibilitychange', onVis);
    }, [playing]);

    const toggle = () => {
      const a = audio.current;
      if (!a) return;
      if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
      else { a.pause(); setPlaying(false); }
    };

    return (
      <>
        <audio ref={audio} src={src} loop preload="none" />
        {visible && (
          <button
            onClick={toggle}
            aria-label={playing ? `Pausar música: ${title}` : `Reproducir música: ${title}`}
            className="fixed bottom-5 right-5 z-50 grid size-12 place-items-center rounded-full border border-[var(--c-accent)] bg-black/40 backdrop-blur"
          >
            {playing ? '❚❚' : '♪'}
          </button>
        )}
      </>
    );
  },
);
```

### El sobre

```tsx
// src/invitation/scenes/Envelope.tsx
'use client';
import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../motion/gsap';
import { useLenis } from '../motion/SmoothScroll';

type Props = { name: string; onOpen: () => void };

export function Envelope({ name, onOpen }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const lenis = useLenis();

  // Bloquear el scroll mientras el sobre está cerrado
  useGSAP(() => {
    document.documentElement.style.overflow = 'hidden';
    lenis?.stop();
    gsap.from('.env-hint', { opacity: 0, y: 10, duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    return () => { document.documentElement.style.overflow = ''; };
  }, { scope: root, dependencies: [lenis] });

  const { contextSafe } = useGSAP({ scope: root });

  const open = contextSafe(() => {
    if (opened) return;
    setOpened(true);
    onOpen(); // ← inicia la música dentro del gesto del usuario

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = '';
        lenis?.start();
        root.current?.remove();
      },
    });

    if (reduce) {
      tl.to(root.current, { autoAlpha: 0, duration: 0.6 });
      return;
    }

    tl.to('.env-seal', { scale: 1.3, autoAlpha: 0, duration: 0.5, ease: 'back.in(2)' })
      .to('.env-flap', { rotateX: 180, duration: 1.1, ease: 'power3.inOut' }, '-=0.1')
      .set('.env-flap', { zIndex: 0 })
      .to('.env-letter', { yPercent: -55, duration: 1.1, ease: 'power3.out' }, '-=0.3')
      .to('.env-body', { yPercent: 120, duration: 1, ease: 'power3.in' }, '+=0.2')
      .to('.env-letter', { scale: 6, autoAlpha: 0, duration: 1, ease: 'power2.in' }, '<0.2')
      .to(root.current, { autoAlpha: 0, duration: 0.5 }, '-=0.3');
  });

  return (
    <div ref={root} className="fixed inset-0 z-40 grid place-items-center bg-[var(--c-bg)]">
      <button
        onClick={open}
        aria-label={`Abrir la invitación de ${name}`}
        className="relative h-[52vw] max-h-72 w-[78vw] max-w-md [perspective:1200px]"
      >
        <div className="env-letter absolute inset-x-[6%] top-[8%] h-[84%] rounded bg-[var(--c-ink)] text-[var(--c-bg)] grid place-items-center font-[family-name:var(--f-display)] text-4xl">
          {name}
        </div>
        <div className="env-body absolute inset-0 rounded bg-[var(--c-bg-2)] shadow-2xl" />
        <div
          className="env-flap absolute inset-x-0 top-0 z-10 h-1/2 origin-top bg-[var(--c-bg-2)] [backface-visibility:hidden] [clip-path:polygon(0_0,100%_0,50%_100%)]"
        />
        <div className="env-seal absolute left-1/2 top-1/2 z-20 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--c-accent)] shadow-lg" />
      </button>
      <p className="env-hint absolute bottom-[12svh] text-sm tracking-[0.3em] uppercase opacity-80">
        Toca para abrir
      </p>
    </div>
  );
}
```

> El código es una base: ajusta formas, sombras y texturas según tu diseño en Figma. Para un sello de lacre realista, usa un SVG o una animación de Rive en lugar del círculo.

**Listo cuando:**
- [ ] Al tocar, el sobre se abre en menos de 3 segundos y la música empieza.
- [ ] Antes de abrir no se puede hacer scroll; después sí.
- [ ] El botón de música aparece y funciona.
- [ ] Probado en Android (Chrome) e iPhone (Safari).

**Commit:** `feat: escena del sobre con apertura 3D y música`

---

## Paso 1.6: Escena 2, revelación del nombre

**Aprende antes:** SplitText (dividir en letras, opción `mask`, `autoSplit` + `onSplit`), *stagger*.

```tsx
// src/invitation/scenes/Reveal.tsx
'use client';
import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../motion/gsap';

export function Reveal({ name, phrase, dateLabel }: { name: string; phrase: string; dateLabel: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      SplitText.create('.reveal-name', {
        type: 'chars',
        mask: 'chars',
        autoSplit: true,                  // se vuelve a dividir si cambia la fuente o el tamaño
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 110,
            rotate: 8,
            stagger: 0.05,
            duration: 1.1,
            ease: 'power4.out',
            scrollTrigger: { trigger: root.current, start: 'top 65%' },
          }),
      });

      gsap.from('.reveal-fade', {
        autoAlpha: 0, y: 24, stagger: 0.15, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 55%' },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="scene text-center">
      <div>
        <p className="reveal-fade tracking-[0.4em] uppercase text-[var(--c-accent)]">Mis XV años</p>
        <h1 className="reveal-name font-[family-name:var(--f-display)] text-[length:var(--fs-hero)] leading-none">
          {name}
        </h1>
        <p className="reveal-fade mx-auto mt-6 max-w-sm font-[family-name:var(--f-serif)] text-[length:var(--fs-body)] italic">
          {phrase}
        </p>
        <p className="reveal-fade mt-8 tracking-widest">{dateLabel}</p>
      </div>
    </section>
  );
}
```

Para la fecha legible usa `Intl.DateTimeFormat('es', { dateStyle: 'full', timeZone: ... })`.

**Extra de brillo dorado:** aplica al nombre un `background: linear-gradient(...)` con `background-clip: text` y anima `background-position` en bucle lento.

**Listo cuando:** el nombre aparece letra por letra al llegar a la escena, sin saltos cuando carga la fuente.
**Commit:** `feat: revelación del nombre con SplitText`

---

## Paso 1.7: Escena 3, cuenta regresiva

```tsx
// src/invitation/scenes/Countdown.tsx
'use client';
import { useEffect, useState } from 'react';

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  return {
    días: Math.floor(ms / 86_400_000),
    horas: Math.floor((ms / 3_600_000) % 24),
    min: Math.floor((ms / 60_000) % 60),
    seg: Math.floor((ms / 1000) % 60),
  };
}

export function Countdown({ date }: { date: string }) {
  const target = new Date(date).getTime();
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null); // null en el servidor: evita errores de hidratación

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <section className="scene">
      <div className="text-center">
        <p className="mb-8 tracking-[0.3em] uppercase text-[var(--c-accent)]">Faltan</p>
        <div className="grid grid-cols-4 gap-3" aria-live="off">
          {(t ? Object.entries(t) : [['días', 0], ['horas', 0], ['min', 0], ['seg', 0]]).map(([k, v]) => (
            <div key={k} className="rounded-xl border border-white/15 px-2 py-4">
              <span className="block font-[family-name:var(--f-serif)] text-4xl tabular-nums">
                {String(v).padStart(2, '0')}
              </span>
              <span className="text-xs uppercase tracking-widest opacity-70">{k}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Mejora (opcional):** animar el cambio de cada dígito con un efecto *flip* (el dígito viejo sale hacia arriba y el nuevo entra desde abajo) usando GSAP sobre un `key` que cambia.

**Listo cuando:** la cuenta avanza cada segundo y llega a cero el día del evento.
**Commit:** `feat: cuenta regresiva`

---

## Paso 1.8: Escena 4, historia con fotos (scroll fijado)

Es la escena más "cinematográfica": la sección se **fija** en pantalla y el scroll va revelando una foto tras otra.

**Aprende antes:** `pin`, `scrub`, `end: '+=300%'`, `clip-path: inset()`, `next/image`.

```tsx
// src/invitation/scenes/Story.tsx
'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { gsap, useGSAP } from '../motion/gsap';

type Item = { src: string; alt: string; caption: string };

export function Story({ items }: { items: Item[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const photos = gsap.utils.toArray<HTMLElement>('.story-photo');
      const captions = gsap.utils.toArray<HTMLElement>('.story-caption');

      gsap.set(photos.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(captions.slice(1), { autoAlpha: 0, y: 30 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: `+=${(items.length - 1) * 100}%`,
          pin: true,
          scrub: 1,
        },
      });

      photos.slice(1).forEach((photo, i) => {
        tl.to(photo, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' })
          .to(photos[i].querySelector('img'), { scale: 1.15, ease: 'none' }, '<')
          .to(captions[i], { autoAlpha: 0, y: -30 }, '<')
          .to(captions[i + 1], { autoAlpha: 1, y: 0 }, '<0.3');
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden">
      {items.map((it, i) => (
        <figure key={it.src} className="story-photo absolute inset-0" style={{ zIndex: i }}>
          <Image src={it.src} alt={it.alt} fill sizes="100vw" className="object-cover" priority={i === 0} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        </figure>
      ))}
      {items.map((it) => (
        <p
          key={it.caption}
          className="story-caption absolute inset-x-6 bottom-[14svh] z-50 text-center font-[family-name:var(--f-serif)] text-[length:var(--fs-title)] leading-tight"
        >
          {it.caption}
        </p>
      ))}
    </section>
  );
}
```

> **Con movimiento reducido**, las capas quedan apiladas. Para ese caso, en la versión final muestra las fotos una debajo de otra (layout alternativo con una clase condicional).

**Listo cuando:**
- [ ] La sección queda fija mientras pasan las 4 fotos y luego se suelta.
- [ ] Sin tirones en Android de gama media (revisa el panel Performance: nada de "Layout" en rojo durante el scroll).

**Commit:** `feat: historia con fotos fijadas y reveladas con scroll`

---

## Paso 1.9: Escenas 5 a 7, personas y lugares

### Botones de mapa (sin cargar mapas pesados)

```tsx
// src/invitation/scenes/Venue.tsx
import type { z } from 'zod';
import type { Venue as VenueSchema } from '../schema';

type Venue = z.infer<typeof VenueSchema>;

export function Venue({ v }: { v: Venue }) {
  const google = `https://www.google.com/maps/search/?api=1&query=${v.lat},${v.lng}`;
  const waze = `https://waze.com/ul?ll=${v.lat},${v.lng}&navigate=yes`;

  return (
    <section className="scene">
      <div className="venue-card w-full max-w-md rounded-3xl border border-white/15 bg-white/5 p-8 text-center backdrop-blur">
        <p className="tracking-[0.3em] uppercase text-[var(--c-accent)]">{v.title}</p>
        <h2 className="mt-3 font-[family-name:var(--f-serif)] text-[length:var(--fs-title)]">{v.name}</h2>
        <p className="mt-2 opacity-80">{v.address}</p>
        <p className="mt-4 text-2xl">{v.time} h</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <a href={google} target="_blank" rel="noopener" className="rounded-full bg-[var(--c-accent)] py-3 font-semibold text-[var(--c-bg)]">Google Maps</a>
          <a href={waze} target="_blank" rel="noopener" className="rounded-full border border-[var(--c-accent)] py-3">Waze</a>
        </div>
      </div>
    </section>
  );
}
```

**Animación de entrada:** la tarjeta gira desde `rotateY: -90` hasta `0` al entrar en pantalla (ScrollTrigger con `start: 'top 75%'`, sin scrub).

**Alternativa sin JavaScript para entradas simples (CSS scroll-driven animations):**

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .fade-in-view {
      animation: fade-up linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 60%;
    }
  }
}
@keyframes fade-up { from { opacity: 0; translate: 0 40px; } to { opacity: 1; translate: 0 0; } }
```

Úsala para entradas sencillas (nombres de padres y padrinos). Usa GSAP para coreografías.

**Listo cuando:** los botones abren Google Maps y Waze en el lugar correcto desde el celular.
**Commit:** `feat: padres, padrinos y lugares con mapas`

---

## Paso 1.10: Escenas 8 a 10, itinerario, vestimenta y regalos

### Itinerario: una línea que se dibuja con el scroll

```tsx
// fragmento de src/invitation/scenes/Itinerary.tsx
useGSAP(() => {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.itin-line', {
      drawSVG: '0%',
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom 70%', scrub: true },
    });
    gsap.utils.toArray<HTMLElement>('.itin-item').forEach((el) => {
      gsap.from(el, {
        autoAlpha: 0, x: 30, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%' },
      });
    });
  });
}, { scope: root });
```

El SVG es una línea vertical (`<path class="itin-line" d="M2 0 V1000" />`) a la izquierda, con cada hora (`.itin-item`) a la derecha.

### Vestimenta y regalos

Escenas simples: título, texto, círculos de colores sugeridos y botones a la mesa de regalos. Reutiliza `.fade-in-view`.

**Listo cuando:** la línea del itinerario avanza y retrocede con el scroll.
**Commit:** `feat: itinerario, vestimenta y regalos`

---

## Paso 1.11: Escenas 11 y 12, confirmación y cierre

En la demo el formulario **todavía no guarda en base de datos**. Se conecta en el paso 3.8. Por ahora envía los datos por WhatsApp a un número (sirve para las ventas a mano de la Parte 2).

```tsx
// src/invitation/scenes/Rsvp.tsx (versión demo)
'use client';
import confetti from 'canvas-confetti';
import { useState } from 'react';

export function Rsvp({ maxCompanions, deadline, whatsapp }: { maxCompanions: number; deadline: string; whatsapp: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `Confirmación: ${f.get('name')} · ${f.get('attending') === 'si' ? 'Asistiré' : 'No podré asistir'} · Acompañantes: ${f.get('companions')} · ${f.get('message') ?? ''}`;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      confetti({ particleCount: 120, spread: 80, colors: ['#C9A24B', '#E8E1F5', '#FFFFFF'] });
    }
  }

  if (sent) return <section className="scene text-center"><p className="text-3xl">¡Gracias! Te espero ✨</p></section>;

  return (
    <section className="scene">
      <form onSubmit={onSubmit} className="w-full max-w-md space-y-4">
        <h2 className="text-center font-[family-name:var(--f-serif)] text-[length:var(--fs-title)]">Confirma tu asistencia</h2>
        <p className="text-center opacity-70">Antes del {deadline}</p>
        <label className="block">Nombre completo
          <input name="name" required autoComplete="name" className="mt-1 w-full rounded-xl bg-white/10 p-3" />
        </label>
        <fieldset className="grid grid-cols-2 gap-3">
          <legend className="mb-1">¿Asistirás?</legend>
          <label className="rounded-xl bg-white/10 p-3"><input type="radio" name="attending" value="si" required /> Sí</label>
          <label className="rounded-xl bg-white/10 p-3"><input type="radio" name="attending" value="no" /> No</label>
        </fieldset>
        <label className="block">Acompañantes
          <select name="companions" className="mt-1 w-full rounded-xl bg-white/10 p-3">
            {Array.from({ length: maxCompanions + 1 }, (_, i) => <option key={i}>{i}</option>)}
          </select>
        </label>
        <label className="block">Mensaje (opcional)
          <textarea name="message" rows={3} className="mt-1 w-full rounded-xl bg-white/10 p-3" />
        </label>
        <button className="w-full rounded-full bg-[var(--c-accent)] py-4 font-semibold text-[var(--c-bg)]">Confirmar</button>
      </form>
    </section>
  );
}
```

**Cierre:** frase final, nombre, y abajo "Hecho con **Telón** · Crea la tuya" (enlace a la landing). Este enlace es tu motor de crecimiento.

**Listo cuando:** el formulario se puede llenar con el teclado del celular sin que la página salte, y abre WhatsApp con el mensaje.
**Commit:** `feat: confirmación y cierre`

---

## Paso 1.12: Unir todo

```tsx
// src/invitation/Invitation.tsx
'use client';
import { useRef } from 'react';
import type { InvitationContent } from './schema';
import { SmoothScroll } from './motion/SmoothScroll';
import { MusicPlayer, type MusicHandle } from './audio/MusicPlayer';
import { Envelope } from './scenes/Envelope';
import { Reveal } from './scenes/Reveal';
import { Countdown } from './scenes/Countdown';
import { Story } from './scenes/Story';
import { Venue } from './scenes/Venue';
// ...resto de escenas
import './themes/midnight-butterflies/theme.css';

export function Invitation({ content }: { content: InvitationContent }) {
  const music = useRef<MusicHandle>(null);
  const dateLabel = new Intl.DateTimeFormat('es', { dateStyle: 'full', timeZone: 'America/Mexico_City' })
    .format(new Date(content.date));

  return (
    <SmoothScroll>
      <main className={`theme-${content.themeId}`}>
        <Envelope name={content.honoree.name} onOpen={() => music.current?.start()} />
        <Reveal name={content.honoree.name} phrase={content.honoree.phrase} dateLabel={dateLabel} />
        <Countdown date={content.date} />
        {content.story.length > 0 && <Story items={content.story} />}
        {/* People, Venue x N, Itinerary, DressCode, Gifts, Rsvp, Closing */}
        {content.venues.map((v) => <Venue key={v.kind} v={v} />)}
      </main>
      {content.music && <MusicPlayer ref={music} src={content.music.src} title={content.music.title} />}
    </SmoothScroll>
  );
}
```

```tsx
// src/app/demo/page.tsx
import { Invitation } from '@/invitation/Invitation';
import { demoContent } from '@/invitation/content.example';

export const metadata = {
  title: 'Mis XV años · Valentina',
  description: 'Estás invitado a celebrar conmigo. Toca para abrir.',
};

export default function DemoPage() {
  return <Invitation content={demoContent} />;
}
```

**Detalle importante:** la zona horaria del formato de fecha se tomará del evento cuando haya base de datos (`timezone` en el contenido).

**Listo cuando:** `/demo` muestra las 12 escenas de corrido, de la apertura al cierre.
**Commit:** `feat: invitación demo completa`

---

## Paso 1.13: Pulir, medir y publicar

### Lista de pulido

- [ ] **Rendimiento:** Lighthouse móvil ≥ 90; LCP < 2 s; nada de tirones en Android de gama media (Performance de DevTools con CPU ×4 más lento).
- [ ] **Imágenes:** todas con `next/image`, `sizes` correcto, originales de máximo 2000 px.
- [ ] **Música:** MP3 de 96–128 kbps, `preload="none"` (se carga al abrir el sobre).
- [ ] **Movimiento reducido:** activa "Reducir movimiento" en el sistema y recorre toda la invitación.
- [ ] **Textos extremos:** prueba un nombre de 3 letras y uno de 25 ("María Fernanda Guadalupe").
- [ ] **Navegadores:** Chrome Android, Safari iPhone, Chrome escritorio, y **el navegador interno de WhatsApp, Instagram y Facebook** (abre el enlace desde un chat: es como lo verán los invitados).
- [ ] **Vista previa al compartir:** agrega `app/demo/opengraph-image.png` (1200 × 630) con el nombre y la fecha. Pega el enlace en WhatsApp y revisa que salga bonito.
- [ ] **Limpieza:** ScrollTrigger se limpia solo con `useGSAP`; revisa en consola que no haya errores ni advertencias.

### Publicar

1. Sube el repositorio a GitHub.
2. En Vercel: **Add New → Project →** importa el repositorio → **Deploy**.
3. Conecta tu dominio en **Settings → Domains**.

### Para tu portafolio

- Graba un video vertical de 20–30 s de la apertura y el scroll (pantalla del celular).
- Escribe un estudio de caso: problema, proceso de diseño, decisiones técnicas (Lenis + ScrollTrigger, audio desbloqueado por gesto, presupuesto de rendimiento) y resultados.

**Listo cuando:** la demo está en tu dominio y la abriste desde WhatsApp en dos celulares distintos.
**Commit:** `chore: pulido y publicación de la demo`

---

# PARTE 2. Validación (antes de construir la plataforma)

## Paso 2.1: Landing con lista de espera

Página simple en `/`: video de la demo, botón "Ver demo", 3 beneficios (impacta, confirma asistencia, se comparte por WhatsApp), precio de lanzamiento y formulario de correo o WhatsApp para la lista de espera (puede ser un Google Form o Tally al inicio).

## Paso 2.2: Contenido en redes

- 5 videos verticales: apertura del sobre, nombre letra por letra, historia con fotos, confirmación con confeti, "así lo ven tus invitados en WhatsApp".
- Publica en TikTok, Instagram Reels y grupos de Facebook de quinceañeras, organizadoras y salones.

## Paso 2.3: Ventas a mano

1. Ofrece un **precio de lanzamiento** (ej. el precio Premium con descuento).
2. Cobra por Mercado Pago (link de pago) o transferencia.
3. Para cada cliente: copia `content.example.ts`, cambia los datos y publícala en `/demo-nombre` (más adelante serán `/i/[slug]`).
4. Pregunta a cada cliente: ¿qué te faltó?, ¿cuánto habrías pagado?, ¿qué tan fácil fue darme los datos?

## Paso 2.4: Decidir

| Resultado | Decisión |
|---|---|
| ≥ 5 ventas o ≥ 30 en lista de espera | Construye la plataforma (Parte 3) |
| Menos | Ajusta precio, plantilla o canal y repite 2 semanas más |

> Anota los pedidos repetidos de los clientes: se convierten en funciones del MVP.

---

# PARTE 3. La plataforma (MVP de autoservicio)

## Paso 3.1: Supabase y variables de entorno

```bash
npm i @supabase/supabase-js @supabase/ssr
```

```bash
# .env.local (nunca lo subas a Git)
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...      # solo en el servidor
NEXT_PUBLIC_SITE_URL=http://localhost:3000
MP_ACCESS_TOKEN=...
MP_WEBHOOK_SECRET=...
RESEND_API_KEY=...
```

Crea dos clientes: uno para el navegador (anon key) y uno de servidor con la service role key. **La service role key nunca debe llegar al navegador** (sin el prefijo `NEXT_PUBLIC_`).

**Aprende:** variables de entorno en Next.js, `@supabase/ssr` para sesiones con cookies.

**Commit:** `chore: configuración de Supabase`

---

## Paso 3.2: Base de datos

Ejecuta en el editor SQL de Supabase (o como migración con la CLI de Supabase):

```sql
-- EVENTOS
create table public.events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users on delete cascade,
  slug text unique not null,
  event_type text not null default 'xv',
  theme_id text not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  plan text check (plan in ('basico', 'premium', 'gala')),
  content jsonb not null default '{}'::jsonb,        -- borrador que edita el anfitrión
  published_content jsonb,                           -- copia congelada que ven los invitados
  timezone text not null default 'America/Mexico_City',
  event_date timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- INVITADOS (para invitaciones nominales)
create table public.guests (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events on delete cascade,
  name text not null,
  max_companions int not null default 0,
  token text unique not null default encode(gen_random_bytes(12), 'hex'),
  phone text,
  created_at timestamptz not null default now()
);

-- CONFIRMACIONES
create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events on delete cascade,
  guest_id uuid references public.guests on delete set null,
  name text not null,
  attending boolean not null,
  companions int not null default 0 check (companions between 0 and 10),
  message text,
  created_at timestamptz not null default now()
);

-- PAGOS
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events on delete cascade,
  provider text not null,
  provider_ref text unique,                -- evita procesar dos veces el mismo pago
  plan text not null,
  amount numeric not null,
  currency text not null,
  status text not null,
  created_at timestamptz not null default now()
);

-- SEGURIDAD (Row Level Security)
alter table public.events   enable row level security;
alter table public.guests   enable row level security;
alter table public.rsvps    enable row level security;
alter table public.payments enable row level security;

create policy "dueño ve sus eventos"   on public.events for select using (auth.uid() = owner_id);
create policy "dueño crea eventos"     on public.events for insert with check (auth.uid() = owner_id);
create policy "dueño edita borrador"   on public.events for update using (auth.uid() = owner_id);

-- El anfitrión SOLO puede editar estas columnas; plan, status y published_content
-- los cambia únicamente el servidor (después de un pago verificado).
revoke update on public.events from authenticated;
grant update (content, theme_id, event_date, timezone, updated_at) on public.events to authenticated;

create policy "dueño gestiona invitados" on public.guests for all
  using (exists (select 1 from public.events e where e.id = event_id and e.owner_id = auth.uid()))
  with check (exists (select 1 from public.events e where e.id = event_id and e.owner_id = auth.uid()));

create policy "dueño ve confirmaciones" on public.rsvps for select
  using (exists (select 1 from public.events e where e.id = event_id and e.owner_id = auth.uid()));

create policy "dueño ve sus pagos" on public.payments for select
  using (exists (select 1 from public.events e where e.id = event_id and e.owner_id = auth.uid()));

-- Los invitados NO tocan la base directamente: las confirmaciones entran por una ruta del servidor.
```

**Aprende:** Postgres básico, JSONB, Row Level Security, permisos por columna.

**Listo cuando:** con un usuario de prueba puedes crear un evento y no puedes cambiar su `status` desde el navegador.
**Commit:** `feat: esquema de base de datos con RLS`

---

## Paso 3.3: Cuentas de anfitrión

- Inicio de sesión con **enlace mágico por correo** y **Google** (Supabase Auth).
- Rutas protegidas: todo lo que está en `app/(app)/` exige sesión (middleware de `@supabase/ssr`).
- Pantalla "Mis eventos" con botón "Crear invitación".

**Listo cuando:** puedes entrar, salir y ver solo tus eventos.
**Commit:** `feat: autenticación de anfitriones`

---

## Paso 3.4: De demo a motor de plantillas

1. Mueve el tema y las escenas a un **registro de temas**:

```ts
// src/invitation/themes/registry.ts
export const themes = {
  'midnight-butterflies': {
    name: 'Mariposas de Medianoche',
    eventTypes: ['xv'],
    tier: 'premium',
    preview: '/themes/midnight-butterflies.jpg',
  },
  // nuevas plantillas se agregan aquí
} as const;

export type ThemeId = keyof typeof themes;
```

2. `Invitation.tsx` decide qué escenas mostrar según el contenido (si `story` está vacío, no hay escena de historia; si hay dos lugares, dos escenas).
3. Crea **3 plantillas más de XV años** cambiando tema y variantes de animación, no la estructura.

**Listo cuando:** cambiar `themeId` en el contenido cambia todo el aspecto sin tocar código.
**Commit:** `feat: registro de temas y 4 plantillas de XV`

---

## Paso 3.5: El visor público `/i/[slug]`

```tsx
// src/app/i/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { Invitation } from '@/invitation/Invitation';
import { InvitationContent } from '@/invitation/schema';
import { createServiceClient } from '@/lib/supabase/service';

export const revalidate = 3600; // caché de 1 hora; se invalida al publicar

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { robots: { index: false, follow: false }, title: `Invitación · ${slug}` };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = createServiceClient();
  const { data } = await supabase
    .from('events')
    .select('id, published_content, status')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (!data?.published_content) notFound();
  const content = InvitationContent.parse(data.published_content);
  return <Invitation content={content} eventId={data.id} />;
}
```

- Invitaciones **no indexadas** por Google (privacidad).
- Al publicar o republicar: `revalidatePath('/i/' + slug)`.
- Invitado nominal: `/i/xv-valentina?g=TOKEN` → saludo personalizado y límite de acompañantes de ese invitado.

**Listo cuando:** un evento publicado en la base se ve en `/i/su-slug` y carga igual de rápido que la demo.
**Commit:** `feat: visor público de invitaciones`

---

## Paso 3.6: Editor por pasos con vista previa

```bash
npm i react-hook-form @hookform/resolvers
npx shadcn@latest init
npx shadcn@latest add button input textarea select form card tabs dialog sonner
```

**Pasos del editor:**

| Paso | Campos |
|---|---|
| 1. Plantilla | Galería de temas con vista previa |
| 2. Datos | Nombre, frase, fecha y hora, zona horaria |
| 3. Familia | Padres, padrinos |
| 4. Lugares | Ceremonia y recepción: nombre, dirección, hora, ubicación (buscar o pegar enlace de Google Maps) |
| 5. Fotos e historia | Hasta 8 fotos con frase |
| 6. Música | Elegir de la biblioteca |
| 7. Secciones opcionales | Itinerario, vestimenta, regalos (interruptores) |
| 8. Confirmaciones | Fecha límite, acompañantes por defecto |

**Claves técnicas:**
- Un solo formulario (`react-hook-form` + `zodResolver(InvitationContent.partial())`), dividido en pasos.
- **Autoguardado** del borrador cada 2 s después del último cambio (actualiza `events.content`).
- **Vista previa en un `<iframe>`** que carga `/preview/[id]` dentro de un marco de celular. Así ScrollTrigger y Lenis funcionan igual que en la invitación real. El editor avisa al iframe que recargue con `postMessage` después de cada guardado.

**Listo cuando:** una persona que no eres tú crea una invitación completa en menos de 15 minutos sin preguntarte nada.
**Commit:** `feat: editor por pasos con vista previa`

---

## Paso 3.7: Subida de fotos

```bash
npm i browser-image-compression
```

1. En el navegador: comprimir a máximo 2000 px y ~80% de calidad **antes** de subir (una foto de 12 MB pasa a ~400 KB).
2. Subir a Supabase Storage en `events/{eventId}/{uuid}.jpg` (bucket público de solo lectura con nombres imposibles de adivinar, o privado con URLs firmadas).
3. `next/image` sirve tamaños y formatos óptimos (configura `images.remotePatterns` con tu dominio de Supabase).
4. Recorte opcional con un componente de recorte (`react-easy-crop`).

**Listo cuando:** subir 8 fotos desde el celular con datos móviles tarda menos de un minuto.
**Commit:** `feat: subida y compresión de fotos`

---

## Paso 3.8: Confirmaciones reales (RSVP)

```ts
// src/app/api/rsvp/route.ts
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceClient } from '@/lib/supabase/service';

const Body = z.object({
  eventId: z.string().uuid(),
  guestToken: z.string().optional(),
  name: z.string().min(2).max(80),
  attending: z.boolean(),
  companions: z.number().int().min(0).max(10),
  message: z.string().max(500).optional(),
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 });
  const b = parsed.data;
  const db = createServiceClient();

  const { data: event } = await db.from('events').select('id, status, published_content').eq('id', b.eventId).single();
  if (!event || event.status !== 'published') return NextResponse.json({ error: 'No encontrado' }, { status: 404 });

  let guestId: string | null = null;
  let max = (event.published_content as { rsvp: { maxCompanions: number } }).rsvp.maxCompanions;

  if (b.guestToken) {
    const { data: g } = await db.from('guests').select('id, max_companions').eq('token', b.guestToken).eq('event_id', b.eventId).single();
    if (g) { guestId = g.id; max = g.max_companions; }
  }
  if (b.companions > max) return NextResponse.json({ error: `Máximo ${max} acompañantes` }, { status: 400 });

  const { error } = await db.from('rsvps').insert({
    event_id: b.eventId, guest_id: guestId, name: b.name,
    attending: b.attending, companions: b.companions, message: b.message,
  });
  if (error) return NextResponse.json({ error: 'No se pudo guardar' }, { status: 500 });

  return NextResponse.json({ ok: true });
}
```

- Agrega **límite de solicitudes** por IP (ej. Upstash Ratelimit) para evitar spam.
- Cambia el `Rsvp.tsx` de la demo para que haga `fetch('/api/rsvp', ...)` en vez de abrir WhatsApp.
- Si el invitado ya confirmó (por token), muestra "Ya confirmaste, ¿quieres cambiar tu respuesta?".

**Listo cuando:** confirmas desde el celular y aparece en la base de datos; un número de acompañantes mayor al permitido se rechaza.
**Commit:** `feat: confirmaciones guardadas en base de datos`

---

## Paso 3.9: Panel del anfitrión

| Bloque | Contenido |
|---|---|
| Resumen | Confirmados (personas totales), no asisten, pendientes, visitas |
| Lista | Tabla de confirmaciones con búsqueda y filtros |
| Invitados nominales | Agregar invitados (uno por uno o pegando una lista), copiar su enlace personal, botón "Enviar por WhatsApp" (`https://wa.me/?text=...`) |
| Exportar | Descargar CSV o Excel para el salón |
| Compartir | Enlace general, código QR, botón WhatsApp |

**Listo cuando:** la mamá de la quinceañera sabe cuántas personas van sin abrir ningún chat.
**Commit:** `feat: panel del anfitrión`

---

## Paso 3.10: Pagos con Mercado Pago

```bash
npm i mercadopago
```

### Crear el pago

```ts
// src/app/api/checkout/route.ts (extracto)
import { MercadoPagoConfig, Preference } from 'mercadopago';

const mp = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN! });

// ...tras verificar que el usuario es dueño del evento y validar el plan:
const pref = await new Preference(mp).create({
  body: {
    items: [{ id: plan, title: `Invitación ${plan}`, quantity: 1, unit_price: price, currency_id: currency }],
    external_reference: eventId,                                   // así sabemos qué evento se pagó
    metadata: { plan },
    back_urls: {
      success: `${site}/app/eventos/${eventId}?pago=ok`,
      failure: `${site}/app/eventos/${eventId}?pago=error`,
      pending: `${site}/app/eventos/${eventId}?pago=pendiente`,
    },
    auto_return: 'approved',
    notification_url: `${site}/api/webhooks/mercadopago`,
  },
});
return NextResponse.json({ url: pref.init_point });
```

### Recibir la confirmación (webhook)

```ts
// src/app/api/webhooks/mercadopago/route.ts (extracto)
import crypto from 'node:crypto';
import { MercadoPagoConfig, Payment } from 'mercadopago';

export async function POST(req: Request) {
  const url = new URL(req.url);
  const dataId = url.searchParams.get('data.id') ?? '';
  const xSignature = req.headers.get('x-signature') ?? '';
  const xRequestId = req.headers.get('x-request-id') ?? '';

  // 1) Verificar la firma: que el aviso venga de verdad de Mercado Pago
  const parts = Object.fromEntries(xSignature.split(',').map((p) => p.trim().split('=')));
  const manifest = `id:${dataId};request-id:${xRequestId};ts:${parts.ts};`;
  const expected = crypto.createHmac('sha256', process.env.MP_WEBHOOK_SECRET!).update(manifest).digest('hex');
  const valid = parts.v1 && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1));
  if (!valid) return new Response('firma inválida', { status: 401 });

  // 2) Consultar el pago a Mercado Pago (nunca confiar en lo que dice el navegador)
  const mp = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN! });
  const payment = await new Payment(mp).get({ id: dataId });

  if (payment.status === 'approved') {
    // 3) Guardar el pago (provider_ref es único: si llega dos veces, no se duplica)
    // 4) Marcar plan, copiar content → published_content, status = 'published'
    // 5) revalidatePath(`/i/${slug}`) y enviar correo de confirmación
  }
  return new Response('ok');
}
```

**Reglas de oro de los pagos:**
- La invitación se publica **solo desde el webhook**, nunca desde la página de "pago exitoso".
- El webhook puede llegar **más de una vez**: el índice único en `provider_ref` evita duplicados.
- Prueba con las **cuentas y tarjetas de prueba** de Mercado Pago antes de usar credenciales reales.
- Para clientes fuera de los países de Mercado Pago, agrega **Lemon Squeezy o Paddle** después (mismo patrón: checkout + webhook firmado).

**Listo cuando:** pagas con una tarjeta de prueba y la invitación se publica sola en segundos.
**Commit:** `feat: pagos con Mercado Pago y publicación por webhook`

---

## Paso 3.11: Imagen para compartir en WhatsApp

```tsx
// src/app/i/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og';
import { createServiceClient } from '@/lib/supabase/service';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data } = await createServiceClient()
    .from('events').select('published_content').eq('slug', slug).single();
  const c = data?.published_content as { honoree: { name: string } } | undefined;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0B1026', color: '#F4EFE6' }}>
        <div style={{ fontSize: 36, letterSpacing: 12, color: '#C9A24B' }}>MIS XV AÑOS</div>
        <div style={{ fontSize: 140 }}>{c?.honoree.name ?? 'Invitación'}</div>
        <div style={{ fontSize: 32, opacity: 0.8 }}>Toca para abrir tu invitación</div>
      </div>
    ),
    size,
  );
}
```

Para usar la tipografía caligráfica en la imagen, carga el archivo de la fuente y pásalo en la opción `fonts` de `ImageResponse`.

**Listo cuando:** al pegar el enlace en WhatsApp aparece la tarjeta con el nombre.
**Commit:** `feat: imagen de vista previa para compartir`

---

## Paso 3.12: Correos

```bash
npm i resend @react-email/components
```

| Correo | Cuándo |
|---|---|
| Bienvenida | Al crear la cuenta |
| Pago confirmado + enlace de la invitación | Webhook aprobado |
| Nueva confirmación | Cada RSVP (o resumen diario, configurable) |
| Recordatorio (plan Premium) | 7 días antes de la fecha límite, a los invitados nominales con correo |

**Commit:** `feat: correos transaccionales`

---

## Paso 3.13: Analítica y errores

- **PostHog** o **Plausible:** embudo landing → elegir plantilla → editor → pago → publicación.
- **Sentry:** errores en celulares reales (verás fallos de Safari que no verías en tu computadora).
- Contador de visitas por invitación (para el panel).

**Commit:** `feat: analítica y monitoreo`

---

## Paso 3.14: Legal y privacidad

- [ ] Aviso de privacidad (anfitriones e invitados) y términos de uso; revisados por un abogado.
- [ ] Casilla obligatoria: "Tengo permiso para publicar estas fotos" (importante con menores de edad).
- [ ] Botón "Reportar contenido" en el pie de cada invitación.
- [ ] Borrado automático de fotos 12 meses después del evento (tarea programada).
- [ ] Opción de eliminar la cuenta y todos los datos.
- [ ] Archivo `assets/LICENCIAS.md` con la licencia de cada fuente, ilustración y pista de música.

**Commit:** `docs: textos legales y políticas de datos`

---

# PARTE 4. Lanzamiento

## Paso 4.1: Pruebas finales

- [ ] **10 personas reales** crean y pagan una invitación sin tu ayuda (puedes devolverles el dinero o regalarles el plan).
- [ ] Flujo completo en: Android gama media, iPhone, escritorio, navegador interno de WhatsApp/Instagram.
- [ ] Pago aprobado, rechazado y pendiente; webhook repetido; webhook con firma falsa (debe rechazarse).
- [ ] Respaldo automático de la base de datos activado.

## Paso 4.2: Pruebas automáticas mínimas

```bash
npm i -D vitest @playwright/test
```

- **Vitest:** esquema de contenido, cálculo de cuenta regresiva, verificación de firma del webhook.
- **Playwright:** recorrido "crear evento → editar → vista previa" y "abrir invitación → confirmar asistencia" en viewport móvil.

## Paso 4.3: Landing final

- Video de la apertura arriba, galería de plantillas con demos en vivo, precios en moneda local, preguntas frecuentes, testimonios **reales** de las ventas de la Parte 2 (con permiso).

## Paso 4.4: Lanzar

- Anuncio en redes con los videos.
- Código de descuento para las personas de la lista de espera.
- Mensaje a organizadoras y salones con código de afiliado.

---

# PARTE 5. Después del MVP

Cada nuevo tipo de evento sigue la misma receta:

1. Añadir el tipo en el esquema (`eventType: z.enum([...])`) con sus campos propios.
2. Crear 2–4 temas nuevos.
3. Si hace falta, crear una escena nueva (ej. "Mesa de regalos de boda", "Pregunta final" para regalos digitales).
4. Página de aterrizaje con SEO para ese evento ("invitación de boda digital", "invitación de bautizo").

| Orden | Qué agregar | Escenas nuevas |
|---|---|---|
| 1 | **Bodas** | Dos nombres, ceremonia civil, hospedaje |
| 2 | Cumpleaños infantiles, bautizos, primeras comuniones, baby showers, graduaciones | Temas festivos |
| 3 | **Regalos digitales** (aniversario, San Valentín) | Pregunta interactiva final, sin RSVP |
| 4 | Galería colaborativa con QR, recordatorios por WhatsApp, dominio propio | — |
| 5 | Plantillas "Gala" con 3D (Three.js / React Three Fiber) | Escenas 3D |
| 6 | App para anfitriones (PWA → Capacitor) y check-in con QR | — |

---

# Anexos

## A. Ruta de aprendizaje alineada a los pasos

| Antes del paso | Estudia |
|---|---|
| 1.1 | Next.js App Router, Server vs Client Components |
| 1.3 | Variables CSS, `clamp()`, `svh`, áreas seguras |
| 1.4 | GSAP: `to/from/timeline`; ScrollTrigger; `useGSAP`; Lenis |
| 1.5 | CSS 3D transforms; posiciones en timelines; política de autoplay de audio |
| 1.6 | SplitText (`mask`, `autoSplit`, `onSplit`); `gsap.matchMedia()` |
| 1.8 | `pin`, `scrub`, `clip-path`; `next/image` |
| 1.10 | SVG: paths; DrawSVG; CSS scroll-driven animations |
| 1.13 | DevTools Performance, Lighthouse, depuración remota en Android |
| 3.2 | SQL básico, JSONB, Row Level Security |
| 3.6 | React Hook Form + Zod; `postMessage` con iframes |
| 3.10 | Webhooks, firmas HMAC, idempotencia |

**Recursos:** documentación y demos de GSAP, Codrops, Awwwards, documentación de Lenis, web.dev y MDN, documentación de Supabase y de Mercado Pago Developers, el blog de Josh W. Comeau (CSS), Three.js Journey (para la etapa 3D).

## B. Errores comunes y cómo evitarlos

| Problema | Causa | Solución |
|---|---|---|
| Las animaciones se disparan antes o después de tiempo | Las imágenes cargan después y cambian la altura | Da tamaño fijo a las imágenes (`fill` + contenedor con altura) y llama `ScrollTrigger.refresh()` tras cargar |
| La música no suena | Se intentó reproducir sin gesto del usuario | Iniciar el audio dentro del clic de apertura |
| El volumen no cambia en iPhone | iOS no permite cambiar `volume` por código | Usa el botón de música; para fundidos, Web Audio API con un `GainNode` |
| Saltos al cargar la fuente | SplitText dividió antes de que cargara la fuente | `autoSplit: true` con `onSplit`, o esperar `document.fonts.ready` |
| La pantalla "salta" en móviles | Uso de `100vh` | Usa `100svh` |
| Error de hidratación en la cuenta regresiva | El servidor y el navegador calculan horas distintas | Calcular solo en el cliente (`useEffect`) |
| Animaciones duplicadas al navegar | No se limpiaron los ScrollTrigger | Crear todo dentro de `useGSAP` |
| Tirones en Android | Animar `top`, `width`, `filter` pesados o sombras grandes | Animar solo `transform` y `opacity`; menos desenfoques |
| El webhook publica dos veces | Mercado Pago reenvía avisos | Índice único en `provider_ref` y comprobar estado antes de publicar |

## C. Checklist de una plantilla nueva

- [ ] Funciona con nombres cortos y largos, 0 a 8 fotos, 1 o 2 lugares.
- [ ] Lighthouse móvil ≥ 90 y sin tirones en Android de gama media.
- [ ] Probada con "Reducir movimiento" activado.
- [ ] Probada en el navegador interno de WhatsApp.
- [ ] Imagen de vista previa revisada.
- [ ] Licencias de todos los recursos anotadas.

## D. Calendario resumido

| Fechas | Pasos |
|---|---|
| 4–6 dic 2026 | Parte 0 |
| 7–20 dic 2026 | Pasos 1.1–1.13 (demo publicada) |
| 21 dic 2026 – 3 ene 2027 | Parte 2 (validación) |
| 4 ene – 28 feb 2027 | Pasos 3.1–3.14 (MVP) |
| 1–7 mar 2027 | Parte 4 (lanzamiento) |
| Mar 2027 en adelante | Parte 5 (bodas y demás) |

---

*Telón · Guía paso a paso v1.0 · Diciembre de 2026. Marca cada casilla al terminar y actualiza la guía con lo que aprendas.*
