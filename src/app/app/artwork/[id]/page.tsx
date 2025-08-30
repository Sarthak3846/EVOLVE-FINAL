'use client';

import { useParams } from 'next/navigation';
import { useArtworkQuery } from '@/hooks/useArtworkQuery';
import { ArtworkView } from '@/components/Artwork/ArtworkView';
import { PromptChat } from '@/components/Chat/PromptChat';
import { pageVariants, pageTransition } from '@/lib/animations/variants';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function ArtworkDetailPage() {
  const params = useParams();
  const artworkId = params.id as string;
  const { data: artwork, isLoading, error } = useArtworkQuery(artworkId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !artwork) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">Error loading artwork: {error?.message || 'Artwork not found'}</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="space-y-8"
    >
      <ArtworkView artwork={artwork} />
      <PromptChat artwork={artwork} />
    </motion.div>
  );
}
