import { useQuery } from '@tanstack/react-query';
import { Artwork } from '@/types';

const fetchArtwork = async (artworkId: string): Promise<Artwork> => {
  const response = await fetch(`/api/mock/artworks/${artworkId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch artwork');
  }
  return response.json();
};

export const useArtworkQuery = (artworkId: string) => {
  return useQuery({
    queryKey: ['artwork', artworkId],
    queryFn: () => fetchArtwork(artworkId),
    enabled: !!artworkId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};
