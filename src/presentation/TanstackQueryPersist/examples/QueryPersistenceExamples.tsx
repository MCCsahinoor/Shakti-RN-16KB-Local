import { useQuery } from '@tanstack/react-query';

// Example 1: Query with explicit persistence control
export const useUserDetailsWithPersistence = () => {
    return useQuery({
        queryKey: ['userDetails'],
        queryFn: async () => {
            // Your API call here
            return fetch('/api/user-details').then(res => res.json());
        },
        // Explicitly enable persistence for this query
        persist: true,
        // Custom persistence options
        persistOptions: {
            // Only persist if data is less than 1MB
            shouldPersist: (data: any) => {
                return JSON.stringify(data).length < 1000000;
            },
            // Custom serialization
            serialize: (data: any) => {
                // Remove sensitive data before persisting
                const { password, token, ...safeData } = data;
                return safeData;
            },
        },
    });
};

// Example 2: Query that should NOT be persisted
export const useTemporarySearchResults = (searchTerm: string) => {
    return useQuery({
        queryKey: ['searchResults', searchTerm],
        queryFn: async () => {
            return fetch(`/api/search?q=${searchTerm}`).then(res => res.json());
        },
        // Explicitly disable persistence for this query
        persist: false,
        // Short cache time since it's temporary
        gcTime: 5 * 60 * 1000, // 5 minutes
    });
};

// Example 3: Query with conditional persistence
export const useConditionalPersistenceQuery = (userId: string, shouldPersist: boolean) => {
    return useQuery({
        queryKey: ['userProfile', userId],
        queryFn: async () => {
            return fetch(`/api/user/${userId}/profile`).then(res => res.json());
        },
        // Only persist if shouldPersist is true
        persist: shouldPersist,
        // Different cache times based on persistence
        gcTime: shouldPersist ? 24 * 60 * 60 * 1000 : 5 * 60 * 1000, // 24h vs 5min
    });
};

// Example 4: Query with custom persistence filter
export const useCustomPersistenceQuery = () => {
    return useQuery({
        queryKey: ['largeDataset'],
        queryFn: async () => {
            return fetch('/api/large-dataset').then(res => res.json());
        },
        persist: true,
        persistOptions: {
            // Only persist if the dataset is not too large
            shouldPersist: (data: any) => {
                const dataSize = JSON.stringify(data).length;
                const maxSize = 500000; // 500KB limit
                return dataSize < maxSize;
            },
            // Custom error handling for persistence
            onPersistError: (error: Error) => {
                console.warn('Failed to persist query:', error);
                // Optionally disable persistence for this query
                return false;
            },
        },
    });
};

// Example 5: Query with time-based persistence
export const useTimeBasedPersistenceQuery = () => {
    return useQuery({
        queryKey: ['timeSensitiveData'],
        queryFn: async () => {
            return fetch('/api/time-sensitive-data').then(res => res.json());
        },
        persist: true,
        persistOptions: {
            // Only persist if data is less than 1 hour old
            shouldPersist: (data: any, query: any) => {
                const oneHour = 60 * 60 * 1000;
                const isRecent = Date.now() - query.state.dataUpdatedAt < oneHour;
                return isRecent;
            },
        },
    });
};

// Example 6: Query with selective field persistence
export const useSelectiveFieldPersistenceQuery = () => {
    return useQuery({
        queryKey: ['userWithSensitiveData'],
        queryFn: async () => {
            return fetch('/api/user-with-sensitive-data').then(res => res.json());
        },
        persist: true,
        persistOptions: {
            // Only persist non-sensitive fields
            serialize: (data: any) => {
                const {
                    password,
                    creditCard,
                    ssn,
                    ...safeData
                } = data;
                return safeData;
            },
            // Custom deserialization to add back sensitive data placeholders
            deserialize: (data: any) => {
                return {
                    ...data,
                    password: '[REDACTED]',
                    creditCard: '[REDACTED]',
                    ssn: '[REDACTED]',
                };
            },
        },
    });
};

// Example 7: Query with network-based persistence
export const useNetworkBasedPersistenceQuery = () => {
    return useQuery({
        queryKey: ['networkDependentData'],
        queryFn: async () => {
            return fetch('/api/network-dependent-data').then(res => res.json());
        },
        persist: true,
        persistOptions: {
            // Only persist if we have a good network connection
            shouldPersist: (data: any) => {
                // You can check network status here
                const isOnline = navigator.onLine;
                const hasGoodConnection = true; // Implement your own logic
                return isOnline && hasGoodConnection;
            },
        },
    });
};

// Example 8: Query with user preference-based persistence
export const useUserPreferencePersistenceQuery = (userPrefersPersistence: boolean) => {
    return useQuery({
        queryKey: ['userPreferenceData'],
        queryFn: async () => {
            return fetch('/api/user-preference-data').then(res => res.json());
        },
        persist: userPrefersPersistence,
        // Adjust cache time based on user preference
        gcTime: userPrefersPersistence ? 24 * 60 * 60 * 1000 : 30 * 60 * 1000,
    });
}; 