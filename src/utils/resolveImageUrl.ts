import { API_BASE_URL, MINIO_PUBLIC_BASE_URL } from '@/src/config/api';

const LOCALHOST_MINIO = 'http://localhost:9000';

/** Converte URLs do MinIO salvas com localhost para o host acessível no dispositivo. */
export function resolveImageUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;

  if (url.startsWith(LOCALHOST_MINIO)) {
    return url.replace(LOCALHOST_MINIO, MINIO_PUBLIC_BASE_URL);
  }

  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
      const apiHost = new URL(API_BASE_URL).hostname;
      parsed.hostname = apiHost;
      return parsed.toString();
    }
  } catch {
    return url;
  }

  return url;
}
