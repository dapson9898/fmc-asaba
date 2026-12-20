# FMC Asaba Website

## Run locally

**Prerequisite:** Node.js

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set `NEWS_API_URL` to the cPanel news endpoint. The URL is used only by the Vite development proxy and server-side API functions; it is not embedded in frontend code.
3. Start the app with `npm run dev`.

Use a valid HTTPS endpoint for production. Keep `.env.local` private; only `.env.example` is committed.

## Deploy to Vercel

1. Set the Vercel build command to `npm run build` and the output directory to `dist`.
2. In **Project Settings → Environment Variables**, set `NEWS_API_URL` to the absolute HTTPS URL of the cPanel endpoint, for example `https://your-domain.example/fmc_admin/api/news`. Add it to the Production and Preview environments you use. The cPanel certificate must be valid for that hostname; Vercel rejects invalid certificates.
3. Deploy or redeploy. The browser requests `/api/news`; `api/news.js` fetches the configured cPanel endpoint server-side. The Vercel rewrite sends client-side routes to `index.html` while leaving `/api/...` routes available.

News images are also fetched through the server-side `/api/news-image` endpoint, so the cPanel hostname is not part of the frontend bundle.

## Deploy to cPanel/FTP

1. Set `VITE_NEWS_IMAGE_BASE_PATH=/fmc_admin/public/` in `.env.local` before building. This same-origin path tells the frontend where image files live; it also selects `/fmc_admin/api/news` for the news API automatically. It contains no hostname. In Windows PowerShell, you can instead run `$env:VITE_NEWS_IMAGE_BASE_PATH='/fmc_admin/public/'` and then `npm.cmd run build`.
2. Upload the **contents** of `dist/` to the website's document root. The included `public/.htaccess` is copied into `dist/` and provides SPA fallback for routes such as `/signin` and `/departments/...`, while allowing `/fmc_admin/...` requests to reach cPanel.
3. Confirm that HTTPS is enabled for both the website and API. If deployed under a subdirectory rather than the domain root, adjust the `.htaccess` rewrite base and the API path accordingly.

`VITE_NEWS_IMAGE_BASE_PATH` is a public same-origin path embedded at build time, not a hostname. Leave it unset for Vercel; Vercel uses the server-side image proxy instead.

## Verify the deployment

- Open the cPanel API URL and confirm it returns HTTP 200 with JSON.
- On Vercel, open `/api/news` on the deployed site. On FTP, check the configured cPanel API path.
- In the browser's Network and Console panels, confirm the news request and article images load without HTTP, CORS, or mixed-content errors.
- Refresh a nested client-side route to confirm the SPA fallback works.
