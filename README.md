<img src="assets/icon.svg" width="64" height="64" alt="">

# Centro de Padres Salesianos Alameda — Enlaces Oficiales

Sitio web estilo Linktree para centralizar el perfil de **Instagram**, el **Canal de WhatsApp**, avisos temporales y enlaces institucionales del Centro de Padres Salesianos Alameda (CEPA), listo para desplegar en **Cloudflare Workers**.

## Stack

- **React 19** + **TypeScript 7**
- **Vite 8** + **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Cloudflare Workers Static Assets** (`@cloudflare/vite-plugin`, `wrangler`, `public/_headers` con CSP estricto y `_redirects` generado en build)
- **Lucide React** para iconos de interfaz, SVGs vectoriales para marcas y **QRCode** (carga diferida) para compartir y descargar pósters QR con la insignia institucional

## Configurar los enlaces y avisos

Edita directamente [src/config/site.ts](src/config/site.ts) (`DEFAULT_INSTAGRAM_URL`, `DEFAULT_WHATSAPP_URL`, `STATIC_ANNOUNCEMENT` y `SECONDARY_LINKS`) o define las variables de entorno (ver `.env.example`):

- `VITE_INSTAGRAM_URL`
- `VITE_WHATSAPP_CHANNEL_URL` *(si sigue usando la URL de ejemplo, la tarjeta se muestra como "Próximamente" sin enlace roto)*
- `VITE_SITE_URL` *(por defecto `https://linkscepa.vmhq.cl/`)*
- `VITE_CF_WEB_ANALYTICS_TOKEN` *(opcional, inyecta Cloudflare Web Analytics sin cookies)*
- `VITE_ANNOUNCEMENT_TITLE`, `VITE_ANNOUNCEMENT_TEXT`, `VITE_ANNOUNCEMENT_URL`, `VITE_ANNOUNCEMENT_LABEL`, `VITE_ANNOUNCEMENT_EXPIRES_AT` (`YYYY-MM-DD` o ISO) y `VITE_ANNOUNCEMENT_TONE` (`info` | `highlight`) *(opcional, banner temporal con vencimiento automático)*

> El build emite una advertencia si el canal de WhatsApp sigue usando la URL de ejemplo. Para bloquear el build en CI/despliegue si falta configurar, ejecuta `STRICT_LINKS=true pnpm build`.

## Rutas cortas (redirecciones)

El build genera automáticamente `_redirects` para Cloudflare Workers con enlaces cortos fáciles de compartir en circulares impresas o reuniones:

- `/ig` y `/instagram` → Instagram oficial
- `/wa` y `/whatsapp` → Canal oficial de WhatsApp *(o `/` si aún no está configurado)*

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
