export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Method not allowed.' });
  }

  const imagePath = request.query?.path;
  if (
    typeof imagePath !== 'string' ||
    !/^uploads\/news\/[A-Za-z0-9._-]+$/i.test(imagePath)
  ) {
    return response.status(400).json({ error: 'Invalid news image path.' });
  }

  const newsApiUrl = process.env.NEWS_API_URL;
  if (!newsApiUrl) {
    return response.status(500).json({ error: 'The news service is not configured.' });
  }

  let upstreamUrl;
  try {
    const apiUrl = new URL(newsApiUrl);
    const publicPath = apiUrl.pathname.replace(/\/api\/news\/?$/, '/public/');
    if (publicPath === apiUrl.pathname) {
      return response.status(500).json({ error: 'The news service URL is invalid.' });
    }
    upstreamUrl = new URL(`${publicPath}${imagePath}`, apiUrl.origin);
  } catch {
    return response.status(500).json({ error: 'The news service URL is invalid.' });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const upstream = await fetch(upstreamUrl, { signal: controller.signal });
    if (!upstream.ok) {
      return response.status(upstream.status).json({ error: 'Unable to load the news image.' });
    }

    const contentType = upstream.headers.get('content-type');
    if (!contentType?.startsWith('image/')) {
      return response.status(502).json({ error: 'The news service returned an invalid image.' });
    }

    response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    response.setHeader('Content-Type', contentType);
    return response.status(200).send(Buffer.from(await upstream.arrayBuffer()));
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'AbortError';
    return response.status(502).json({
      error: timedOut ? 'The news image request timed out.' : 'Unable to reach the news service.',
    });
  } finally {
    clearTimeout(timeout);
  }
}
