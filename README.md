# FMC Asaba Website

## Run locally

**Prerequisite:** Node.js

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`. `NEWS_API_URL` is the absolute cPanel news endpoint used by Vite's development proxy. The browser requests localhost, so it does not need cross-origin access to cPanel.
3. Start the app with `npm run dev`.

The supplied cPanel host currently has a certificate hostname mismatch, so the local development example uses HTTP. This setting is only for the local Vite proxy. Before using HTTPS in production, install a valid certificate for the cPanel API hostname and confirm the HTTPS endpoint returns JSON. Keep database credentials on the server; neither `NEWS_API_URL` nor `VITE_NEWS_API_URL` should contain secrets.

## Deploy to Vercel

1. Set the Vercel build command to `npm run build` and the output directory to `dist`.
2. In **Project Settings → Environment Variables**, set `NEWS_API_URL` to the absolute HTTPS URL of the cPanel endpoint, for example `https://your-domain.example/fmc_admin/api/news`. Add it to the Production and Preview environments you use. The cPanel certificate must be valid for that hostname; Vercel rejects invalid certificates.
3. Deploy or redeploy. The browser requests `/api/news`; `api/news.js` fetches the configured cPanel endpoint server-side. The Vercel rewrite sends client-side routes to `index.html` while leaving `/api/...` routes available.

## Deploy to cPanel/FTP

1. Build with `VITE_NEWS_API_URL=/fmc_admin/api/news` to make the site call the cPanel API on the same origin. In Windows PowerShell, run `$env:VITE_NEWS_API_URL='/fmc_admin/api/news'` and then `npm.cmd run build`. In macOS/Linux shells, run `VITE_NEWS_API_URL=/fmc_admin/api/news npm run build`. If the API is on another host, use its absolute HTTPS URL instead and configure CORS on that API for the website's origin.
2. Upload the **contents** of `dist/` to the website's document root. The included `public/.htaccess` is copied into `dist/` and provides SPA fallback for routes such as `/signin` and `/departments/...`, while allowing `/fmc_admin/...` requests to reach cPanel.
3. Confirm that HTTPS is enabled for both the website and API. If deployed under a subdirectory rather than the domain root, adjust the `.htaccess` rewrite base and the API path accordingly.

If a production build uses the default `/api/news` URL on a static FTP host, the frontend detects an HTML/404 response from that route and retries `/fmc_admin/api/news` on the same host. Setting `VITE_NEWS_API_URL` as above is still recommended so the site requests the correct API directly.

`VITE_NEWS_API_URL` is embedded in the frontend at build time and is public. Rebuild after changing it. The default `/api/news` is intended for Vercel; a static FTP deployment needs the cPanel path or another server-side proxy.

## Verify the deployment

- Open the cPanel API URL and confirm it returns HTTP 200 with JSON.
- On Vercel, open `/api/news` on the deployed site. On FTP, check the configured cPanel API path.
- In the browser's Network and Console panels, confirm the news request and article images load without HTTP, CORS, or mixed-content errors.
- Refresh a nested client-side route to confirm the SPA fallback works.
