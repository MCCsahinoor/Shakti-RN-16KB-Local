import { QueryClient } from '@tanstack/react-query';
import { persistQueryClient } from '@tanstack/react-query-persist-client';
import { createPersistenceFilter, filterSensitiveData, PersistenceFilterOptions } from './utils/queryPersistenceUtils';
import { createMMKVStorage } from './storage/mmkvStorage';

// Blacklisted keys that should never be stored
const BLACKLISTED_KEYS = ['dailyInvoiceMail'];

/**
 * Check if a key contains any blacklisted terms
 */
const isBlacklisted = (key: string): boolean => {
    return BLACKLISTED_KEYS.some(blacklistedKey =>
        key.toLowerCase().includes(blacklistedKey.toLowerCase())
    );
};

export interface QueryPersistenceConfig {
    queryClient: QueryClient;
    storage?: ReturnType<typeof createMMKVStorage>;
    filterOptions?: PersistenceFilterOptions;
    storageKey?: string;
}

/**
 * Sets up React Query persistence with filtering and sensitive data protection
 */
const setupQueryPersistence = (config: QueryPersistenceConfig) => {
    const {
        queryClient,
        storage = createMMKVStorage(),
        filterOptions = {
            includeKeys: ['accountStatus', 'topFiveCardData', 'outStandingData', 'paymentDuesData', 'transactionSummary'],
            excludeKeys: ['dailyInvoiceMail'],
            maxAge: 24 * 60 * 60 * 1000, // 24 hours
            maxSize: 1000000, // 1MB
            excludeFailed: true,
        },
        storageKey = 'react-query-cache',
    } = config;

    // Create persistence filter
    const persistenceFilter = createPersistenceFilter(filterOptions);

    // Set up React Query persistence
    persistQueryClient({
        queryClient,
        persister: {
            persistClient: (client: any) => {
                // Filter queries before persisting
                const filteredClient = {
                    ...client,
                    queries: Object.fromEntries(
                        Object.entries(client.queries || {}).filter(([queryKey, query]: [string, any]) => {
                            // Check if key is blacklisted
                            if (isBlacklisted(queryKey)) {
                                console.warn(`Attempted to persist query with blacklisted key: ${queryKey}. Persistence blocked.`);
                                return false;
                            }

                            // Use the persistence filter
                            const shouldPersist = persistenceFilter(queryKey, query);
                            // Additional custom filters can be added here
                            // For example, filter sensitive data
                            if (shouldPersist && query.state?.data) {
                                query.state.data = filterSensitiveData(query.state.data);
                            }
                            return shouldPersist;
                        })
                    ),
                    mutations: client.mutations || {},
                };

                // Actually persist the filtered data
                storage.set(storageKey, JSON.stringify(filteredClient));
            },
            restoreClient: () => {
                const cached = storage.getString(storageKey);
                return cached ? JSON.parse(cached) : undefined;
            },
            removeClient: () => {
                storage.delete(storageKey);
            },
        },
    });
};

export default setupQueryPersistence; 