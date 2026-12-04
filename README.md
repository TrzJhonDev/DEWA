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
    └── themes/midnight-butterflies/theme.css
```

**Regla:** las escenas no escriben textos fijos del evento; todo sale del contenido.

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
