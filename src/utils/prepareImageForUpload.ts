import * as ImageManipulator from 'expo-image-manipulator';

const MAX_WIDTH = 1600;
const JPEG_QUALITY = 0.75;

/**
 * Reduz resolução e comprime a imagem antes do upload (fotos de celular costumam passar de 1–10 MB).
 */
export const prepareImageForUpload = async (uri: string): Promise<string> => {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: MAX_WIDTH } }],
    {
      compress: JPEG_QUALITY,
      format: ImageManipulator.SaveFormat.JPEG,
    },
  );

  return result.uri;
};
