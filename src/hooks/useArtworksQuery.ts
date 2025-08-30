import { useInfiniteQuery } from '@tanstack/react-query';
import { Artwork, PaginatedResponse } from '@/types';

interface ArtworksQueryParams {
  pageSize?: number;
}

const fetchArtworks = async ({ pageParam = 1, pageSize = 10 }): Promise<PaginatedResponse<Artwork>> => {
  const response = await fetch(`/api/mock/artworks?page=${pageParam}&pageSize=${pageSize}`);
  if (!response.ok) {
    throw new Error('Failed to fetch artworks');
  }
  return response.json();
};

export const useArtworksQuery = ({ pageSize = 10 }: ArtworksQueryParams = {}) => {
  return useInfiniteQuery({
    queryKey: ['artworks', pageSize],
    queryFn: ({ pageParam }) => fetchArtworks({ pageParam, pageSize }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage.hasNextPage) return undefined;
      return lastPage.page + 1;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};
