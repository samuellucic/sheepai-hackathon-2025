'use client';

import { useCallback, useEffect, useState } from 'react';
import { Pageable, PageResponse } from '../types/types';

export type PaginatedProps<T> = {
  fetch: (pageable: Pageable) => Promise<PageResponse<T>>;
};

export type PaginatedData<T> = {
  page: number;
  data: PageResponse<T>;
};

const usePaginated = <T>({ fetch }: PaginatedProps<T>) => {
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [pageData, setPageData] = useState<PaginatedData<T>>();

  const fetchPaged = useCallback(
    async (pageable: Pageable) => {
      const page = pageable.page;
      let pageNumber = page;
      if (page < 0) {
        pageNumber = 0;
      } else if (pageData?.data.totalPages && page > pageData?.data.totalPages) {
        pageNumber = pageData?.data.totalPages;
      }

      const data = await fetch(pageable);
      setPageData({
        page: pageNumber,
        data,
      });
    },
    [fetch, pageData?.data.totalPages]
  );

  useEffect(() => {
    fetchPaged({ page, size });
  }, [fetchPaged, page, size]);

  return {
    data: pageData?.data.items ?? [],
    size,
    setSize,
    page,
    setPage,
    total: pageData?.data.totalElements ?? 0,
  } as const;
};

export default usePaginated;
