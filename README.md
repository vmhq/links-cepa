<img src="assets/icon.svg" width="64" height="64" alt="">

# Centro de Padres Salesianos Alameda — Enlaces Oficiales

Sitio web estilo Linktree para centralizar el perfil de **Instagram** y el **Canal de WhatsApp** del Centro de Padres Salesianos Alameda (CEPA), listo para desplegar en **Cloudflare Workers**.

## Stack

- **React 19** + **TypeScript 7**
- **Vite 8** + **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Cloudflare Workers Static Assets** (`@cloudflare/vite-plugin` + `wrangler`)
- **Lucide React** para iconos de interfaz y SVGs vectoriales para los logos de Instagram y WhatsApp

## Configurar los enlaces

Edita directamente [src/config/site.ts](src/config/site.ts) o define las variables de entorno (ver `.env.example`):

- `VITE_INSTAGRAM_URL`
- `VITE_WHATSAPP_CHANNEL_URL`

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
