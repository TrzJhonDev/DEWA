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
│   ├── page.tsx                  # portada (será la landing)
│   └── demo/                     # la invitación demo + imagen para compartir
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

## Antes de publicar la demo

- [ ] Reemplazar `public/demo/musica.mp3` (vals provisional) por una pista con licencia comercial.
- [ ] Reemplazar `public/demo/foto-1.jpg` … `foto-4.jpg` (degradados provisionales) por fotos reales.
- [ ] Poner tu número en `rsvp.whatsapp` dentro de `src/invitation/content.example.ts`.
- [ ] Anotar cada recurso en [`assets/LICENCIAS.md`](assets/LICENCIAS.md).

## Publicar en Vercel

1. Crea un repositorio vacío en GitHub (sin README) y súbelo:
   ```bash
   git remote add origin https://github.com/<tu-usuario>/dewa.git
   git push -u origin main
   ```
2. En [vercel.com](https://vercel.com): **Add New → Project →** importa el repositorio **→ Deploy** (detecta Next.js solo).
3. Conecta tu dominio en **Settings → Domains**. Si usas uno propio, agrega la variable `NEXT_PUBLIC_SITE_URL=https://tu-dominio` para que la imagen al compartir use esa dirección.
4. Abre la demo desde un chat de WhatsApp en dos celulares distintos (así la verán los invitados).
