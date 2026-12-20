import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv, Plugin} from 'vite';

function mediaPlugin(): Plugin {
  return {
    name: 'vite-plugin-aistudio-media',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/assets/aistudio/')) {
          const rawPath = req.url.split('?')[0].split('#')[0];
          try {
            const decodedPath = decodeURIComponent(rawPath);
            const relativePath = decodedPath.replace(/^\//, '');
            const studioDir = path.resolve(
              __dirname,
              'public',
              'assets',
              'aistudio',
            );
            const filePath = path.resolve(__dirname, 'public', relativePath);
            if (
              filePath.startsWith(studioDir + path.sep) &&
              fs.existsSync(filePath) &&
              fs.statSync(filePath).isFile()
            ) {
              const ext = path.extname(filePath).toLowerCase();
              const mimeMap: Record<string, string> = {
                '.jpg': 'image/jpeg',
                '.jpeg': 'image/jpeg',
                '.png': 'image/png',
                '.gif': 'image/gif',
                '.webp': 'image/webp',
                '.svg': 'image/svg+xml',
                '.bmp': 'image/bmp',
                '.ico': 'image/x-icon',
                '.mp4': 'video/mp4',
                '.webm': 'video/webm',
                '.ogv': 'video/ogg',
                '.mp3': 'audio/mpeg',
                '.wav': 'audio/wav',
                '.ogg': 'audio/ogg',
                '.pdf': 'application/pdf',
              };
              res.setHeader(
                'Content-Type',
                mimeMap[ext] || 'application/octet-stream',
              );
              res.setHeader('Cache-Control', 'no-cache');
              fs.createReadStream(filePath).pipe(res);
              return;
            }
          } catch {
            // Fall through if URI decoding or file access fails
          }
        }
        next();
      });
    },
  };
}
// LINT.ThenChange(//depot/google3/java/com/google/alkali/boq/makersuite/applet_dev_service/templates/initializers/react_theme/vite.config.ts:aistudio_media_plugin)

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const configuredNewsApiPath = env.VITE_NEWS_API_URL?.trim();
  const configuredNewsImageBasePath = env.VITE_NEWS_IMAGE_BASE_PATH?.trim();
  if (
    configuredNewsApiPath &&
    (!configuredNewsApiPath.startsWith('/') || configuredNewsApiPath.startsWith('//'))
  ) {
    throw new Error('VITE_NEWS_API_URL must be a same-origin path, not an absolute URL.');
  }
  if (
    configuredNewsImageBasePath &&
    (!configuredNewsImageBasePath.startsWith('/') ||
      configuredNewsImageBasePath.startsWith('//'))
  ) {
    throw new Error('VITE_NEWS_IMAGE_BASE_PATH must be a same-origin path, not an absolute URL.');
  }

  let newsApiUrl: URL | undefined;
  if (command === 'serve') {
    if (!env.NEWS_API_URL) {
      throw new Error('NEWS_API_URL must be set in .env to run the local news proxy.');
    }
    newsApiUrl = new URL(env.NEWS_API_URL);
  }
  const imagePublicPath = newsApiUrl
    ? newsApiUrl.pathname.replace(/\/api\/news\/?$/, '/public/')
    : '';

  return {
    plugins: [react(), tailwindcss(), mediaPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      proxy: newsApiUrl
        ? {
            '/api/news-image': {
              target: newsApiUrl.origin,
              changeOrigin: true,
              secure: true,
              rewrite: (requestPath) => {
                const imagePath = new URL(requestPath, 'http://localhost').searchParams.get('path');
                if (!imagePath || !/^uploads\/news\/[A-Za-z0-9._-]+$/i.test(imagePath)) {
                  return `${imagePublicPath}invalid-image-path`;
                }
                return `${imagePublicPath}${imagePath}`;
              },
            },
            '/api/news': {
              target: newsApiUrl.origin,
              changeOrigin: true,
              secure: true,
              rewrite: (requestPath) =>
                requestPath.replace(/^\/api\/news/, newsApiUrl.pathname),
            },
          }
        : undefined,
    },
  };
});
