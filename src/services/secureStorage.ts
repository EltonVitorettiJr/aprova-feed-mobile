import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const useWebStorage = Platform.OS === 'web';

export const getSecureItem = async (key: string): Promise<string | null> => {
  if (useWebStorage) {
    return localStorage.getItem(key);
  }
  return SecureStore.getItemAsync(key);
};

export const setSecureItem = async (key: string, value: string): Promise<void> => {
  if (useWebStorage) {
    localStorage.setItem(key, value);
    return;
  }
  await SecureStore.setItemAsync(key, value);
};

export const deleteSecureItem = async (key: string): Promise<void> => {
  if (useWebStorage) {
    localStorage.removeItem(key);
    return;
  }
  await SecureStore.deleteItemAsync(key);
};
