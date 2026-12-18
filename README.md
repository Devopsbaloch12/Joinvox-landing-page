# Vox landing page

Landing page for [joinvoxbot.com](https://joinvoxbot.com): AI agents as a service.

Built with React and Vite. All page copy lives in `src/content.js`.

## Run locally

```bash
npm install
npm run dev
```

## Build for hosting

```bash
npm run build
```

Upload the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages).

Before going live, set `BOOKING_URL` in `src/content.js` to your real booking link.
