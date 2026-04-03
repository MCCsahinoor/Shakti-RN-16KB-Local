import {configureStore} from '@reduxjs/toolkit';
import {persistStore, persistReducer} from 'redux-persist';
import { createMMKV } from 'react-native-mmkv';
import rootReducer from './rootReducer';

// Lazy-initialize entire store to avoid "runtime not ready" in MMKV v4 (Nitro)
// persistStore() triggers rehydration at module load time, which calls MMKV
// before the Nitro runtime is ready. Deferring everything to first access fixes this.

let _store: ReturnType<typeof configureStore> | null = null;
let _persistor: ReturnType<typeof persistStore> | null = null;

function initStore() {
  if (_store) return;

  const storage = createMMKV({
    id: 'shakti-app-storage',
    encryptionKey: 'b4f93f9973f5b8c8d9c2e7d5a1b3c4e5',
  });

  const reduxStorage = {
    setItem: (key: string, value: string) => {
      storage.set(key, value);
      return Promise.resolve(true);
    },
    getItem: (key: string) => {
      const value = storage.getString(key);
      return Promise.resolve(value);
    },
    removeItem: (key: string) => {
      storage.remove(key);
      return Promise.resolve();
    },
  };

  const persistConfig = {
    key: 'root',
    storage: reduxStorage,
    //   whitelist: ['auth', 'user'], // Add reducers you want to persist
  };

  const persistedReducer = persistReducer(persistConfig, rootReducer);

  _store = configureStore({
    reducer: persistedReducer,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        },
      }),
  });

  _persistor = persistStore(_store);
}

export function getStore() {
  initStore();
  return _store!;
}

export function getPersistor() {
  initStore();
  return _persistor!;
}

// Keep named exports for backward compatibility (used in App.tsx)
export { getStore as store, getPersistor as persistor };

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = ReturnType<typeof getStore>['dispatch'];
