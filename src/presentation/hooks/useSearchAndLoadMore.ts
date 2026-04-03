import {useState, useMemo} from 'react';

interface SearchAndPaginationConfig {
  itemsPerPage?: number;
  initialPage?: number;
  onlyLoadMore?: boolean;
}

interface SearchAndPaginationResult<T> {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  resetSearch: () => void;
  loadMoreData: T[];
  hasMore: boolean;
  loadMore: () => void;
  resetLoadMore: () => void;
  totalResults: number;
  currentPage: number;
  itemsPerPage: number;
}

export const useSearchAndLoadMore = <T extends Record<string, any>>(
  data: T[],
  searchKeys: string[],
  config: SearchAndPaginationConfig = {},
): SearchAndPaginationResult<T> => {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(config.initialPage || 1);
  const itemsPerPage = config.itemsPerPage || 10;

  const filteredData = useMemo(() => {
    if (config.onlyLoadMore) return data;
    if (!searchQuery.trim()) return data;

    return data.filter(item =>
      searchKeys.some(key => {
        const value = item[key];
        return (
          value &&
          value.toString().toLowerCase().includes(searchQuery.toLowerCase())
        );
      }),
    );
  }, [data, searchQuery, searchKeys, config.onlyLoadMore]);

  const loadMoreData = useMemo(() => {
    return filteredData.slice(0, page * itemsPerPage);
  }, [filteredData, page, itemsPerPage]);

  const hasMore = loadMoreData.length < filteredData.length;

  const loadMore = () => {
    if (hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const resetLoadMore = () => {
    setPage(config.initialPage || 1);
  };

  const resetSearch = () => {
    setSearchQuery('');
  };

  return {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
    totalResults: filteredData.length,
    currentPage: page,
    itemsPerPage,
  };
};
