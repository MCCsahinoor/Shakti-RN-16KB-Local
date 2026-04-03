import { MMKV, createMMKV } from 'react-native-mmkv';

type StorageValue = string | number | boolean | object | null;

// Lazy-initialize MMKV to avoid "runtime not ready" in MMKV v4 (Nitro)
let _storage: MMKV | null = null;
function getStorage(): MMKV {
  if (!_storage) {
    _storage = createMMKV();
  }
  return _storage;
}

class LocalStorageHelper {
  static set(key: string, value: StorageValue): void {
    if (value === '' || key === '') {
      throw new Error("Key and value is blank");
    }
    try {
      const storage = getStorage();
      if (typeof value === 'string') {
        storage.set(key, value);
      } else if (typeof value === 'number') {
        storage.set(key, value);
      } else if (typeof value === 'boolean') {
        storage.set(key, value);
      } else {
        storage.set(key, JSON.stringify(value));
      }
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }
  // STORAGE GET
  static get<T>(key: string, defaultValue: 'string' | 'number' | 'boolean' | 'object'): T | null | undefined {
    try {
      const storage = getStorage();
      if (!storage.contains(key)) {
        return null;
      }
      if (defaultValue === 'string') {
        return storage.getString(key) as T;
      } else if (defaultValue === 'number') {
        return storage.getNumber(key) as T;
      } else if (defaultValue === 'boolean') {
        return storage.getBoolean(key) as T;
      } else if (defaultValue === 'object') {
        const value = storage.getString(key);
        return value ? JSON.parse(value) : "" as T;
      }
    } catch (error) {
      console.error('Error reading from storage get:', error);
      return null;
    }
  }


  // STORAGE REMOVE
  static remove(key: string): void {
    try {
      getStorage().remove(key);
    } catch (error) {
      console.error('Error removing from storage:', error);
    }
  }

  // STORAGE CLEAR
  static clear(): void {
    try {
      getStorage().clearAll();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }

  // STORAGE HAS ANY KEY CHECK
  static has(key: string): boolean {
    return getStorage().contains(key);
  }
}

export default LocalStorageHelper;
