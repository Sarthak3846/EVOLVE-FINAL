'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Download, Share2, Heart, Eye, Calendar, User } from 'lucide-react';
import { Artwork } from '@/types';
import { pageVariants, pageTransition } from '@/lib/animations/variants';

interface ArtworkViewProps {
  artwork: Artwork;
}

export function ArtworkView({ artwork }: ArtworkViewProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [selectedEvolution, setSelectedEvolution] = useState(0);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const currentEvolution = artwork.evolutions[selectedEvolution];

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {artwork.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>Owner</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(artwork.evolutions[0]?.createdAt || '')}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span>{artwork.evolutions.length} evolutions</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-3 rounded-lg border transition-colors ${
              isLiked
                ? 'bg-red-500 border-red-500 text-white'
                : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <button className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Download className="w-5 h-5" />
          </button>
          <button className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Artwork Display */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* Main Image */}
            <div className="relative aspect-square bg-gray-100 dark:bg-gray-700">
              <Image
                src={currentEvolution?.imageUrl || artwork.coverImageUrl}
                alt={artwork.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
                priority
              />
            </div>

            {/* Evolution Navigation */}
            {artwork.evolutions.length > 1 && (
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  Evolution History
                </h3>
                <div className="flex gap-2 overflow-x-auto">
                  {artwork.evolutions.map((evolution, index) => (
                    <button
                      key={evolution.id}
                      onClick={() => setSelectedEvolution(index)}
                      className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        index === selectedEvolution
                          ? 'border-primary ring-2 ring-primary/20'
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                      }`}
                    >
                      <Image
                        src={evolution.imageUrl}
                        alt={`Evolution ${evolution.step}`}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Metadata Sidebar */}
        <div className="space-y-6">
          {/* Artwork Info */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Artwork Details
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Title</p>
                <p className="text-gray-900 dark:text-white">{artwork.title}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  artwork.public 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                }`}>
                  {artwork.public ? 'Public' : 'Private'}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Total Evolutions</p>
                <p className="text-gray-900 dark:text-white">{artwork.evolutions.length}</p>
              </div>
            </div>
          </div>

          {/* Current Evolution Info */}
          {currentEvolution && (
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Evolution {currentEvolution.step}
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Prompt</p>
                  <p className="text-gray-900 dark:text-white text-sm leading-relaxed">
                    {currentEvolution.prompt}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Created</p>
                  <p className="text-gray-900 dark:text-white text-sm">
                    {formatDate(currentEvolution.createdAt)}
                  </p>
                </div>
                {currentEvolution.params && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Parameters</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Steps:</span>
                        <span className="ml-2 text-gray-900 dark:text-white">{currentEvolution.params.steps}</span>
                      </div>
                      {currentEvolution.params.guidanceScale && (
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Guidance:</span>
                          <span className="ml-2 text-gray-900 dark:text-white">{currentEvolution.params.guidanceScale}</span>
                        </div>
                      )}
                      {currentEvolution.params.strength && (
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Strength:</span>
                          <span className="ml-2 text-gray-900 dark:text-white">{currentEvolution.params.strength}</span>
                        </div>
                      )}
                      {currentEvolution.params.seed && (
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Seed:</span>
                          <span className="ml-2 text-gray-900 dark:text-white">{currentEvolution.params.seed}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
