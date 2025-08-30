import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EvolveRequest, Evolution, Artwork } from '@/types';

const evolveArtwork = async (request: EvolveRequest): Promise<{ jobId: string }> => {
  const response = await fetch(`/api/mock/artworks/${request.artworkId}/evolve`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });
  
  if (!response.ok) {
    throw new Error('Failed to evolve artwork');
  }
  
  return response.json();
};

export const useEvolveMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: evolveArtwork,
    onMutate: async ({ artworkId, prompt, params }) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['artwork', artworkId] });
      
      // Snapshot the previous value
      const previousArtwork = queryClient.getQueryData(['artwork', artworkId]);
      
      // Optimistically update the artwork with a pending evolution
      const optimisticEvolution: Evolution = {
        id: `pending-${Date.now()}`,
        step: 1,
        prompt,
        imageUrl: '/assets/placeholder-evolving.jpg',
        createdAt: new Date().toISOString(),
        params,
      };
      
      queryClient.setQueryData(['artwork', artworkId], (old: Artwork | undefined) => {
        if (!old) return old;
        return {
          ...old,
          evolutions: [...old.evolutions, optimisticEvolution],
        };
      });
      
      return { previousArtwork, optimisticEvolution };
    },
    onError: (err, { artworkId }, context) => {
      // Rollback on error
      if (context?.previousArtwork) {
        queryClient.setQueryData(['artwork', artworkId], context.previousArtwork);
      }
    },
    onSettled: (data, error, { artworkId }) => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: ['artwork', artworkId] });
    },
  });
};
