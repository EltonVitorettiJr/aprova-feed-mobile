import { api } from '@/src/services/api';
import { prepareImageForUpload } from '@/src/utils/prepareImageForUpload';

type UploadResponse = {
  urls: string[];
};

const UPLOAD_TIMEOUT_MS = 120_000;

export const uploadImageFromUri = async (uri: string): Promise<string> => {
  const preparedUri = await prepareImageForUpload(uri);
  const fileName = `post-${Date.now()}.jpg`;

  const formData = new FormData();
  formData.append('file', {
    uri: preparedUri,
    name: fileName,
    type: 'image/jpeg',
  } as unknown as Blob);

  const { data } = await api.post<UploadResponse>('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: UPLOAD_TIMEOUT_MS,
  });

  if (!data.urls?.length) {
    throw new Error('Upload sem URL retornada');
  }

  return data.urls[0];
};
