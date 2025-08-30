'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { NFTCard } from './NFTCard';
import { mockImages } from '@/data/mocks/images';

export function GalleryGrid() {
  const [selectedSize, setSelectedSize] = useState<'small' | 'medium' | 'large'>('medium');

  // Convert mock images to the format expected by NFTCard
  const artworks = Object.values(mockImages).map((img, index) => ({
    id: img.id,
    ownerId: 'user-1',
    title: img.name,
    baseImageUrl: img.imageUrl,
    coverImageUrl: img.imageUrl,
    public: true,
    evolutions: [
      {
        id: `evolution-${img.id}-1`,
        step: 1,
        prompt: img.prompt,
        imageUrl: img.imageUrl,
        createdAt: img.uploadedAt.toISOString()
      }
    ],
    size: selectedSize,
    createdAt: img.uploadedAt.toISOString(),
    likes: Math.floor(Math.random() * 100) + 10,
    views: Math.floor(Math.random() * 500) + 50,
    author: {
      name: 'Elizabeth Gatalskaya',
      avatarUrl: '/assets/avatar-placeholder.jpg'
    }
  }));

  return (
    <div className="space-y-6">
      {/* Size Filter */}
      <div className="flex gap-2">
        {(['small', 'medium', 'large'] as const).map((size) => (
          <button
            key={size}
            onClick={() => setSelectedSize(size)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedSize === size
                ? 'bg-cyan-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {size.charAt(0).toUpperCase() + size.slice(1)}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {artworks.map((artwork, index) => (
          <motion.div
            key={artwork.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <NFTCard artwork={artwork} />
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-8">
        <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
          Load More Artworks
        </button>
      </div>
    </div>
  );
}
