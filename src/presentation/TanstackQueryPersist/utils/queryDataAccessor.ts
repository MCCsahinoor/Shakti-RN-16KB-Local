import { createMMKVStorage } from '../storage/mmkvStorage';
import LocalStorageHelper from '../../../infrastructure/adopter/localStorage/LocalStorageHelper';
import { QueryClient } from '@tanstack/react-query';

export interface PersistedQueryData {
  queryKey: string;
  data: any;
  status: 'success' | 'error' | 'pending';
  dataUpdatedAt: number;
  errorUpdatedAt?: number;
  fetchStatus: 'fetching' | 'paused' | 'idle';
}

export interface PersistedClientData {
  queries: Record<string, any>;
  mutations: Record<string, any>;
  timestamp?: number;
}

/**
 * Utility class to access React Query persist data
 */
export class QueryDataAccessor {
  private storageKey: string;
  private storage: ReturnType<typeof createMMKVStorage>;

  constructor(storageKey: string = 'react-query-cache') {
    this.storageKey = storageKey;
    this.storage = createMMKVStorage();
  }

  /**
   * Get all persisted React Query data
   */
  getAllPersistedData(): PersistedClientData | null {
    try {
      // Method 1: Using the MMKV storage directly (recommended)
      const cached = this.storage.getString(this.storageKey);
      if (cached) {
        return JSON.parse(cached);
      }

      // Method 2: Fallback to LocalStorageHelper
      const fallbackData = LocalStorageHelper.get<PersistedClientData>(this.storageKey, 'object');
      return fallbackData || null;
    } catch (error) {
      console.error('Error getting persisted data:', error);
      return null;
    }
  }

  /**
   * Get specific query data by query key
   */
  getQueryData(queryKey: string): PersistedQueryData | null {
    try {
      const persistedData = this.getAllPersistedData();
      if (!persistedData?.queries) {
        return null;
      }

      // Find query by key (exact match or partial match)
      const queryEntry = Object.entries(persistedData.queries).find(([key, query]) => {
        return key === queryKey || key.includes(queryKey) || queryKey.includes(key);
      });

      if (!queryEntry) {
        return null;
      }

      const [foundKey, query] = queryEntry;
      return {
        queryKey: foundKey,
        data: query.state?.data,
        status: query.state?.status,
        dataUpdatedAt: query.state?.dataUpdatedAt,
        errorUpdatedAt: query.state?.errorUpdatedAt,
        fetchStatus: query.state?.fetchStatus,
      };
    } catch (error) {
      console.error('Error getting query data:', error);
      return null;
    }
  }

  /**
   * Get all persisted queries as an array
   */
  getAllQueries(): PersistedQueryData[] {
    try {
      const persistedData = this.getAllPersistedData();
      if (!persistedData?.queries) {
        return [];
      }

      return Object.entries(persistedData.queries).map(([queryKey, query]) => ({
        queryKey,
        data: query.state?.data,
        status: query.state?.status,
        dataUpdatedAt: query.state?.dataUpdatedAt,
        errorUpdatedAt: query.state?.errorUpdatedAt,
        fetchStatus: query.state?.fetchStatus,
      }));
    } catch (error) {
      console.error('Error getting all queries:', error);
      return [];
    }
  }

  /**
   * Get queries by status
   */
  getQueriesByStatus(status: 'success' | 'error' | 'pending'): PersistedQueryData[] {
    return this.getAllQueries().filter(query => query.status === status);
  }

  /**
   * Get queries by partial key match
   */
  getQueriesByKeyPattern(pattern: string): PersistedQueryData[] {
    return this.getAllQueries().filter(query => 
      query.queryKey.includes(pattern) || pattern.includes(query.queryKey)
    );
  }

  /**
   * Get queries that were updated within a specific time range
   */
  getQueriesByTimeRange(startTime: number, endTime: number): PersistedQueryData[] {
    return this.getAllQueries().filter(query => 
      query.dataUpdatedAt >= startTime && query.dataUpdatedAt <= endTime
    );
  }

  /**
   * Get the size of persisted data
   */
  getPersistedDataSize(): number {
    try {
      const persistedData = this.getAllPersistedData();
      if (!persistedData) {
        return 0;
      }
      return JSON.stringify(persistedData).length;
    } catch (error) {
      console.error('Error getting persisted data size:', error);
      return 0;
    }
  }

  /**
   * Check if a specific query key exists in persistence
   */
  hasQuery(queryKey: string): boolean {
    return this.getQueryData(queryKey) !== null;
  }

  /**
   * Get summary of persisted data
   */
  getDataSummary(): {
    totalQueries: number;
    successfulQueries: number;
    failedQueries: number;
    pendingQueries: number;
    totalSize: number;
    oldestUpdate: number;
    newestUpdate: number;
  } {
    const queries = this.getAllQueries();
    const totalSize = this.getPersistedDataSize();
    
    const successfulQueries = queries.filter(q => q.status === 'success').length;
    const failedQueries = queries.filter(q => q.status === 'error').length;
    const pendingQueries = queries.filter(q => q.status === 'pending').length;
    
    const timestamps = queries.map(q => q.dataUpdatedAt).filter(t => t > 0);
    const oldestUpdate = timestamps.length > 0 ? Math.min(...timestamps) : 0;
    const newestUpdate = timestamps.length > 0 ? Math.max(...timestamps) : 0;

    return {
      totalQueries: queries.length,
      successfulQueries,
      failedQueries,
      pendingQueries,
      totalSize,
      oldestUpdate,
      newestUpdate,
    };
  }

  /**
   * Clear all persisted data
   */
  clearPersistedData(): boolean {
    try {
      this.storage.remove(this.storageKey);
      return true;
    } catch (error) {
      console.error('Error clearing persisted data:', error);
      return false;
    }
  }

  /**
   * Debug method to log all persisted data
   */
  debugLogPersistedData(): void {
    console.log('=== React Query Persisted Data Debug ===');
    const data = this.getAllPersistedData();
    console.log('Raw persisted data:', data);
    
    const summary = this.getDataSummary();
    console.log('Data summary:', summary);
    
    const queries = this.getAllQueries();
    console.log('All queries:', queries);
    
    console.log('=== End Debug ===');
  }
}

// Lazy-initialized default instance to avoid "runtime not ready" in MMKV v4 (Nitro)
let _queryDataAccessor: QueryDataAccessor | null = null;
function getQueryDataAccessor(): QueryDataAccessor {
  if (!_queryDataAccessor) {
    _queryDataAccessor = new QueryDataAccessor();
  }
  return _queryDataAccessor;
}
export { getQueryDataAccessor as queryDataAccessor };

// Export convenience functions
export const getReactQueryPersistData = () => getQueryDataAccessor().getAllPersistedData();
export const getQueryData = (queryKey: string) => getQueryDataAccessor().getQueryData(queryKey);
export const getAllPersistedQueries = () => getQueryDataAccessor().getAllQueries();
export const getPersistedDataSummary = () => getQueryDataAccessor().getDataSummary();
export const debugPersistedData = () => getQueryDataAccessor().debugLogPersistedData();

/**
 * Clear all React Query cache data (both in-memory and persisted storage)
 * @param queryClient - The QueryClient instance to clear
 * @param storageKey - Optional storage key (defaults to 'react-query-cache')
 */
export const clearReactQueryCache = (
  queryClient: QueryClient,
  storageKey: string = 'react-query-cache'
): void => {
  try {
    // Clear in-memory cache
    queryClient.clear();

    // Clear persisted storage
    const storage = createMMKVStorage();
    storage.remove(storageKey);

    console.log('React Query cache cleared successfully');
  } catch (error) {
    console.error('Error clearing React Query cache:', error);
  }
};
