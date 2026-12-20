import type { SyntheticEvent } from 'react';
import { NewsArticle } from '../types';
import sampleNewsImage from '../assets/images/Sample_news.png';

const configuredNewsApiPath = import.meta.env.VITE_NEWS_API_URL?.trim();
const configuredNewsImageBasePath = import.meta.env.VITE_NEWS_IMAGE_BASE_PATH?.trim().replace(/\/+$/, '');
const isStaticCpanelBuild = import.meta.env.PROD && Boolean(configuredNewsImageBasePath);
const isCpanelApiPath =
  isStaticCpanelBuild || /^\/fmc_admin\/api\/news\/?$/.test(configuredNewsApiPath ?? '');

export const NEWS_API_URL =
  configuredNewsApiPath || (isStaticCpanelBuild ? '/fmc_admin/api/news' : '/api/news');

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const readNewsList = (payload: unknown): unknown[] => {
  if (Array.isArray(payload)) return payload;
  if (!isRecord(payload)) throw new Error('The news API returned an unexpected response.');

  const data = payload.data;
  if (Array.isArray(data)) return data;
  if (isRecord(data) && Array.isArray(data.data)) return data.data;
  if (Array.isArray(payload.news)) return payload.news;

  throw new Error('The news API response did not contain a news list.');
};

const isNullableString = (value: unknown): value is string | null =>
  typeof value === 'string' || value === null;

const isOptionalNullableString = (value: unknown): boolean =>
  value === undefined || isNullableString(value);

const isNewsArticle = (value: unknown): value is NewsArticle => {
  if (!isRecord(value)) return false;

  return (
    Number.isInteger(value.id) &&
    typeof value.title === 'string' &&
    typeof value.summary === 'string' &&
    typeof value.content === 'string' &&
    isOptionalNullableString(value.image_1) &&
    isOptionalNullableString(value.image_2) &&
    isOptionalNullableString(value.image_3) &&
    isOptionalNullableString(value.image_4) &&
    Number.isInteger(value.published) &&
    (typeof value.published_by === 'number' || value.published_by === null) &&
    (typeof value.last_save_user === 'number' || value.last_save_user === null) &&
    typeof value.created_at === 'string' &&
    typeof value.updated_at === 'string' &&
    isNullableString(value.deleted_at)
  );
};

export async function fetchNewsArticles(signal?: AbortSignal): Promise<NewsArticle[]> {
  let response = await fetch(NEWS_API_URL, { signal });
  let body = await response.text();
  const responseIsHtml =
    response.headers.get('content-type')?.includes('text/html') ||
    /^\s*</.test(body);
  const shouldUseCpanelFallback =
    import.meta.env.PROD &&
    !configuredNewsApiPath &&
    (response.status === 404 || (response.ok && responseIsHtml));

  if (!response.ok && !shouldUseCpanelFallback) {
    throw new Error(`The news service returned HTTP ${response.status}.`);
  }

  if (shouldUseCpanelFallback) {
    response = await fetch('/fmc_admin/api/news', { signal });
    if (!response.ok) {
      throw new Error(`The cPanel news service returned HTTP ${response.status}.`);
    }
    body = await response.text();
    if (
      response.headers.get('content-type')?.includes('text/html') ||
      /^\s*</.test(body)
    ) {
      throw new Error('The cPanel news service returned HTML instead of JSON.');
    }
  }

  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error('The news service returned an invalid JSON response.');
    }
    throw error;
  }

  const articles = readNewsList(payload);
  if (!articles.every(isNewsArticle)) {
    throw new Error('The news API returned an article that does not match the expected schema.');
  }

  return articles
    .filter((article) => article.published === 1 && article.deleted_at === null)
    .sort((a, b) => b.id - a.id);
}

export const getNewsImages = (article: NewsArticle): string[] =>
  [article.image_1, article.image_2, article.image_3, article.image_4]
    .filter((image): image is string => typeof image === 'string' && image.trim().length > 0)
    .map((image) => {
      const trimmedImage = image.trim();
      const compactImage = trimmedImage.replace(/\s/g, '');

      if (/^\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(compactImage)) {
        return `data:image/jpeg;base64,${compactImage}`;
      }

      if (/^https?:\/\//i.test(trimmedImage) || trimmedImage.startsWith('//')) {
        return trimmedImage;
      }

      const relativeImagePath = trimmedImage.replace(/^\/+/, '');
      if (!/^uploads\/news\/[A-Za-z0-9._-]+$/i.test(relativeImagePath)) {
        return trimmedImage;
      }

      if (isStaticCpanelBuild && configuredNewsImageBasePath) {
        return `${configuredNewsImageBasePath}/${relativeImagePath}`;
      }

      return isCpanelApiPath
        ? `/fmc_admin/public/${relativeImagePath}`
        : `/api/news-image?path=${encodeURIComponent(relativeImagePath)}`;
    });

export const getNewsImage = (article: NewsArticle, index = 0): string =>
  getNewsImages(article)[index] ?? sampleNewsImage;

export const handleNewsImageError = (event: SyntheticEvent<HTMLImageElement>): void => {
  const image = event.currentTarget;
  const fallbackUrl = new URL(sampleNewsImage, document.baseURI).href;
  if (image.src !== fallbackUrl) image.src = sampleNewsImage;
};

export const formatNewsDate = (date: string): string => {
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return 'Date unavailable';

  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(parsedDate);
};
