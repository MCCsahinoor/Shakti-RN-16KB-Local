// Utility functions for React Query persistence filtering

export interface PersistenceFilterOptions {
    includeKeys?: string[];
    excludeKeys?: string[];
    maxAge?: number;
    maxSize?: number;
    excludeFailed?: boolean;
}

/**
 * Creates a filter function for React Query persistence
 */
export const createPersistenceFilter = (options: PersistenceFilterOptions = {}) => {
    const {
        includeKeys = [],
        excludeKeys = ['dailyInvoiceMail'],
        maxAge = 24 * 60 * 60 * 1000, // 24 hours default
        maxSize = 1000000, // 1MB default
        excludeFailed = true,
    } = options;

    return (queryKey: string, query: any): boolean => {
        // Check if query key should be included
        if (includeKeys.length > 0) {
            const shouldInclude = includeKeys.some(key =>
                queryKey.includes(key) || queryKey.includes(`["${key}"`)
            );
            if (!shouldInclude) return false;
        }

        // Check if query key should be excluded
        if (excludeKeys.length > 0) {
            const shouldExclude = excludeKeys.some(key =>
                queryKey.includes(key) || queryKey.includes(`["${key}"`)
            );
            if (shouldExclude) return false;
        }

        // Exclude failed queries
        if (excludeFailed && query.state?.status !== 'success') {
            return false;
        }

        // Check query age
        if (maxAge > 0) {
            const queryAge = Date.now() - (query.state?.dataUpdatedAt || 0);
            if (queryAge > maxAge) return false;
        }

        // Check query size
        if (maxSize > 0 && query.state?.data) {
            const dataSize = JSON.stringify(query.state.data).length;
            if (dataSize > maxSize) return false;
        }

        return true;
    };
};


/**
 * Filter sensitive data before persistence
 */
export const filterSensitiveData = (data: any): any => {
    if (!data || typeof data !== 'object') return data;

    const sensitiveFields = ['password', 'token', 'apiKey', 'secret'];

    if (Array.isArray(data)) {
        return data.map(item => filterSensitiveData(item));
    }

    const filtered: any = {};
    for (const [key, value] of Object.entries(data)) {
        const isSensitive = sensitiveFields.some(field =>
            key.toLowerCase().includes(field.toLowerCase())
        );

        if (isSensitive) {
            filtered[key] = '[REDACTED]';
        } else if (typeof value === 'object' && value !== null) {
            filtered[key] = filterSensitiveData(value);
        } else {
            filtered[key] = value;
        }
    }

    return filtered;
}; 