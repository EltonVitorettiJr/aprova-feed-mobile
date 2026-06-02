/** URL base da API (use o IP da máquina no Expo Go, não localhost). */
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

function buildMinioPublicBaseUrl(): string {
  if (process.env.EXPO_PUBLIC_MINIO_URL) {
    return process.env.EXPO_PUBLIC_MINIO_URL.replace(/\/$/, '');
  }

  try {
    const api = new URL(API_BASE_URL);
    return `${api.protocol}//${api.hostname}:9000`;
  } catch {
    return 'http://localhost:9000';
  }
}

/** URL pública do MinIO para carregar imagens no app. */
export const MINIO_PUBLIC_BASE_URL = buildMinioPublicBaseUrl();
