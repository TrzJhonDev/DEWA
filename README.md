# DEWA · Invitaciones cinematográficas

*Da'wa* (دعوة): "invitación" en árabe. Invitaciones digitales que se abren como una película: sobre en 3D, música, revelación del nombre, historia con fotos y confirmación de asistencia.

La guía de construcción está en [`docs/guia-paso-a-paso-invitaciones-cinematograficas.md`](docs/guia-paso-a-paso-invitaciones-cinematograficas.md).

## Comandos

```bash
npm install       # dependencias
npm run dev       # desarrollo en http://localhost:3000 (la demo en /demo)
npm run build     # versión de producción
npm run start     # servir la versión de producción
npm run lint      # revisar el código
```

Para probar en el celular con la misma red wifi: `http://<IP-de-tu-PC>:3000/demo`.

## Estructura

```
src/
├── app/
│   ├── page.tsx                  # landing con lista de espera
│   └── demo/                     # la invitación demo + imagen para compartir
├── landing/
│   ├── config.ts                 # precio de lanzamiento y qué incluye
│   ├── waitlist.ts               # Server Action: guarda en data/waitlist.jsonl
│   └── WaitlistForm.tsx, DemoVideo.tsx
└── invitation/
    ├── Invitation.tsx            # arma las 12 escenas en orden
    ├── schema.ts                 # qué datos lleva una invitación (Zod)
    ├── content.example.ts        # datos de la demo: copia este archivo para una invitación nueva
    ├── motion/                   # GSAP, Lenis, movimiento reducido
    ├── audio/MusicPlayer.tsx
    ├── scenes/                   # una escena por archivo
    └── themes/
        ├── registry.ts           # las plantillas: nombre, colores, fondo animado, animación del nombre
        ├── fonts.ts, styles.ts   # letras y hojas de estilo de todas las plantillas
        └── <id>/theme.css        # variables de color y letra de cada plantilla
```

**Regla:** las escenas no escriben textos fijos del evento; todo sale del contenido.

## Plantillas

Una plantilla es un tema visual sobre las mismas 12 escenas: cambiar `themeId` en el contenido cambia colores, letras, fondo animado (mariposas, pétalos, destellos o estrellas fugaces), la forma en que aparece el nombre y el confeti, sin tocar las escenas.

| Plantilla | id | Vista previa |
|---|---|---|
| Mariposas de Medianoche | `midnight-butterflies` | [/demo](http://localhost:3000/demo) |
| Jardín de Rosas (fondo claro) | `jardin-de-rosas` | [/demo/jardin-de-rosas](http://localhost:3000/demo/jardin-de-rosas) |
| Esmeralda Real | `esmeralda-real` | [/demo/esmeralda-real](http://localhost:3000/demo/esmeralda-real) |
| Noche de Plata | `noche-de-plata` | [/demo/noche-de-plata](http://localhost:3000/demo/noche-de-plata) |

Para crear una nueva sigue los pasos al inicio de `src/invitation/themes/registry.ts`. Las escenas solo aparecen si el contenido las trae (sin fotos no hay historia, sin padres ni padrinos no hay escena de personas, con un solo lugar hay una sola escena de lugar).

## Configurar Supabase (base de datos y cuentas)

La app corre en tu computadora; solo la base de datos de prueba vive en un proyecto gratis de Supabase.

1. Entra a [supabase.com](https://supabase.com), crea una cuenta y un proyecto nuevo (plan gratis). Ponle de nombre `dewa-dev`, elige la región más cercana y guarda la contraseña de la base de datos en tu gestor de contraseñas.
2. Copia `.env.example` como `.env.local` (en la raíz del proyecto).
3. En Supabase ve a **Project Settings → API Keys** y pega en `.env.local`:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **Publishable key** (`sb_publishable_…`) → `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - **Secret key** (`sb_secret_…`) → `SUPABASE_SECRET_KEY`
4. Crea las tablas: en Supabase abre **SQL Editor → New query**, pega el archivo [`supabase/migrations/20261204000000_esquema_inicial.sql`](supabase/migrations/20261204000000_esquema_inicial.sql) y pulsa **Run**. Los cambios futuros irán en archivos nuevos dentro de `supabase/migrations/`, en orden de fecha.
5. Reinicia `npm run dev`.

**Tablas:** `events` (borrador en `content`, copia publicada en `published_content`), `guests`, `rsvps` y `payments`. Todas con RLS: cada anfitrión solo ve lo suyo, y `plan`, `status` y `published_content` solo los cambia el servidor.

`.env.local` no se sube a GitHub. La **secret key** da acceso total a la base: no la pegues en chats, capturas ni en código.

Clientes en `src/lib/supabase/`: `client.ts` (navegador), `server.ts` (servidor, con la sesión del usuario) y `admin.ts` (llave secreta, solo servidor). `src/proxy.ts` renueva la sesión en las rutas del panel.

## Configurar el inicio de sesión (cuentas de anfitrión)

Los anfitriones entran sin contraseña: escriben su correo y reciben un **enlace**. Si es su primera vez, la cuenta se crea sola.

En Supabase (una sola vez): **Authentication → URL Configuration**
- *Site URL:* `http://localhost:3000` (en producción, tu dominio).
- *Redirect URLs:* agrega `http://localhost:3000/**`.

**Mientras usemos el correo gratis de Supabase** (hasta el paso 3.12):
- El correo llega en inglés, con la plantilla por defecto: Supabase ya no deja editarla sin SMTP propio.
- El enlace hay que abrirlo **en el mismo navegador** donde se pidió.
- Solo llega a los miembros de tu organización de Supabase, con un límite de pocos correos por hora. Sirve para probar.

**Con SMTP propio (Resend, paso 3.12):** en **Authentication → Emails** se pegan en **Magic link or OTP** y en **Confirm sign up** el asunto `Tu enlace para entrar a DEWA` y el cuerpo de [`supabase/templates/entrar.html`](supabase/templates/entrar.html) (en español, con el diseño de DEWA y un código de 6 dígitos). Luego se pone `NEXT_PUBLIC_AUTH_EMAIL_CODE=1` en `.env.local`: aparece el campo del código y el enlace funciona en cualquier navegador o aparato.

**Google (opcional):** en **Authentication → Sign In / Providers → Google** pega el *Client ID* y *Client Secret* de Google Cloud y pon `NEXT_PUBLIC_AUTH_GOOGLE=1` en `.env.local`. Sin eso, el botón de Google no aparece.

**Rutas:** `/entrar` (inicio de sesión), `/auth/confirm` (recibe el enlace del correo y la vuelta de Google) y `/app` (panel "Mis eventos", pide sesión). `src/lib/auth.ts` tiene `getHost()` / `requireHost()`: toda página o acción del panel pregunta ahí quién es el anfitrión.

## Landing y lista de espera

- **Precio:** edita `launchPrice` (y opcionalmente `regularPrice`) en `src/landing/config.ts`. Mientras sea `null`, la landing ofrece "precio especial" sin cifra.
- **Lista de espera:** cada registro se agrega como una línea en `data/waitlist.jsonl` (no se sube a GitHub: son datos personales). No se duplican correos ni números. Es provisional: en la Parte 3 pasa a la base de datos.
- **Video de la demo:** `public/landing/demo.mp4` y su póster `demo-poster.jpg`. Vuelve a grabarlo cuando cambien las fotos o la música de la demo.

## Antes de publicar la demo

- [x] Música con licencia comercial (Pixabay) en `public/demo/musica.mp3`.
- [x] Fotos reales (Unsplash) en `public/demo/historia-*.jpg`.
- [ ] Poner tu número en `rsvp.whatsapp` dentro de `src/invitation/content.example.ts`.
- [x] Anotar cada recurso en [`assets/LICENCIAS.md`](assets/LICENCIAS.md).

## Publicar en Vercel

1. Crea un repositorio vacío en GitHub (sin README) y súbelo:
   ```bash
   git remote add origin https://github.com/<tu-usuario>/dewa.git
   git push -u origin main
   ```
2. En [vercel.com](https://vercel.com): **Add New → Project →** importa el repositorio **→ Deploy** (detecta Next.js solo).
3. Conecta tu dominio en **Settings → Domains**. Si usas uno propio, agrega la variable `NEXT_PUBLIC_SITE_URL=https://tu-dominio` para que la imagen al compartir use esa dirección.
4. Abre la demo desde un chat de WhatsApp en dos celulares distintos (así la verán los invitados).
