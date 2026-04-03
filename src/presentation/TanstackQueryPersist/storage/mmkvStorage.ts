import { MMKV, createMMKV } from 'react-native-mmkv';

/**
 * Creates an MMKV storage instance for React Query persistence
 * Uses lazy initialization to avoid "runtime not ready" in MMKV v4 (Nitro)
 */
export const createMMKVStorage = (options: {
    id?: string;
    encryptionKey?: string;
} = {}) => {
    const {
        id = 'react-query-storage',
        encryptionKey = 'b4f93f9973f5b8c8d9c2e7d5a1b3c4e5',
    } = options;

    return createMMKV({
        id,
        encryptionKey,
    });
};

/**
 * Lazy-initialized default MMKV storage instance
 */
let _defaultQueryStorage: MMKV | null = null;
export function getDefaultQueryStorage(): MMKV {
    if (!_defaultQueryStorage) {
        _defaultQueryStorage = createMMKVStorage();
    }
    return _defaultQueryStorage;
}
