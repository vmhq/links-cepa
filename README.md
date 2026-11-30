<img src="assets/icon.svg" width="64" height="64" alt="">

# Centro de Padres Salesianos Alameda — Enlaces Oficiales

Sitio web estilo Linktree para centralizar el perfil de **Instagram**, el **Canal de WhatsApp** y enlaces institucionales del Centro de Padres Salesianos Alameda (CEPA), listo para desplegar en **Cloudflare Workers**.

## Stack

- **React 19** + **TypeScript 7**
- **Vite 8** + **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Cloudflare Workers Static Assets** (`@cloudflare/vite-plugin` + `wrangler` + `public/_headers`)
- **Lucide React** para iconos de interfaz, SVGs vectoriales para marcas y **QRCode** (carga diferida) para compartir y descargar el código QR

## Configurar los enlaces

Edita directamente [src/config/site.ts](src/config/site.ts) (`SOCIAL_LINKS` y los enlaces opcionales en `SECONDARY_LINKS`) o define las variables de entorno (ver `.env.example`):

- `VITE_INSTAGRAM_URL`
- `VITE_WHATSAPP_CHANNEL_URL`
- `VITE_SITE_URL` (por defecto `https://linkscepa.vmhq.cl/`)
- `VITE_CF_WEB_ANALYTICS_TOKEN` (opcional, inyecta Cloudflare Web Analytics sin cookies)

> El build emite una advertencia si el canal de WhatsApp sigue usando la URL de ejemplo. Para bloquear el build en CI/despliegue si falta configurar, ejecuta `STRICT_LINKS=true pnpm build`.

## Comandos

```bash
# Desarrollo local (con runtime de Cloudflare Workers)
pnpm dev

# Compilar producción y validar tipos
pnpm build

# Vista previa del build
pnpm preview

# Desplegar a Cloudflare Workers
pnpm deploy
```

## Despliegue automático (Cloudflare Workers Builds)

Cada `push` a `main` dispara automáticamente el build y despliegue en Cloudflare Workers (`pnpm run build` + `npx wrangler deploy`), y las ramas/PRs generan previews con `npx wrangler preview`.

Variables de build configuradas en Cloudflare (**Workers & Pages → `links-cepa` → Settings → Build → Build variables**):

- `VITE_INSTAGRAM_URL`
- `VITE_WHATSAPP_CHANNEL_URL`
- `STRICT_LINKS=true` *(opcional, bloquea el build si falta la URL de WhatsApp)*
