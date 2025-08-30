'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Settings, ChevronDown, ChevronUp } from 'lucide-react';
import { useEvolveMutation } from '@/hooks/useEvolveMutation';
import { Evolution, Artwork } from '@/types';
import { chatMessageVariants } from '@/lib/animations/variants';

interface PromptChatProps {
  artwork: Artwork;
  onEvolutionComplete?: (evolution: Evolution) => void;
}

export function PromptChat({ artwork, onEvolutionComplete }: PromptChatProps) {
  const [prompt, setPrompt] = useState('');
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [advancedParams, setAdvancedParams] = useState({
    steps: 50,
    guidanceScale: 7.5,
    strength: 0.8,
    seed: Math.floor(Math.random() * 1000000)
  });

  const evolveMutation = useEvolveMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    try {
      const result = await evolveMutation.mutateAsync({
        artworkId: artwork.id,
        prompt: prompt.trim(),
        params: isAdvancedOpen ? advancedParams : undefined
      });

      // Reset form
      setPrompt('');
      
      // The mutation will handle optimistic updates and job polling
      console.log('Evolution started:', result.jobId);
    } catch (error) {
      console.error('Failed to start evolution:', error);
    }
  };

  const handleParamChange = (param: keyof typeof advancedParams, value: number) => {
    setAdvancedParams(prev => ({ ...prev, [param]: value }));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Evolution Chat
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Describe how you want to evolve this artwork
        </p>
      </div>

      {/* Chat Messages */}
      <div className="h-96 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {artwork.evolutions.map((evolution, index) => (
            <motion.div
              key={evolution.id}
              variants={chatMessageVariants}
              initial="initial"
              animate="animate"
              className="flex gap-3"
            >
              {/* User Avatar */}
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-medium text-primary">U</span>
              </div>
              
              {/* Message Content */}
              <div className="flex-1 min-w-0">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                  <p className="text-sm text-gray-900 dark:text-white mb-2">
                    {evolution.prompt}
                  </p>
                  
                  {/* Evolution Result */}
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-600">
                      <img
                        src={evolution.imageUrl}
                        alt={`Evolution ${evolution.step}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Evolution {evolution.step}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(evolution.createdAt)}
                      </p>
                      {evolution.params && (
                        <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                          <span>Steps: {evolution.params.steps}</span>
                          {evolution.params.guidanceScale && (
                            <span className="ml-2">Guidance: {evolution.params.guidanceScale}</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Loading State for Pending Evolution */}
        {evolveMutation.isPending && (
          <motion.div
            variants={chatMessageVariants}
            initial="initial"
            animate="animate"
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-medium text-primary">U</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                <p className="text-sm text-gray-900 dark:text-white mb-2">
                  {prompt}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-lg bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                    <div className="animate-pulse bg-gray-300 dark:bg-gray-500 w-full h-full rounded-lg" />
                  </div>
                  <div className="flex-1">
                    <div className="animate-pulse bg-gray-300 dark:bg-gray-500 h-3 rounded w-20 mb-2" />
                    <div className="animate-pulse bg-gray-300 dark:bg-gray-500 h-2 rounded w-16" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 dark:border-gray-700">
        {/* Advanced Options Toggle */}
        <button
          type="button"
          onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
          className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-3 transition-colors"
        >
          <Settings className="w-4 h-4" />
          Advanced Options
          {isAdvancedOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {/* Advanced Parameters */}
        <AnimatePresence>
          {isAdvancedOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-4 space-y-3 overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Steps
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={advancedParams.steps}
                    onChange={(e) => handleParamChange('steps', parseInt(e.target.value))}
                    className="w-full"
                  />
                  <span className="text-xs text-gray-500">{advancedParams.steps}</span>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Guidance Scale
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="0.5"
                    value={advancedParams.guidanceScale}
                    onChange={(e) => handleParamChange('guidanceScale', parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <span className="text-xs text-gray-500">{advancedParams.guidanceScale}</span>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Strength
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={advancedParams.strength}
                    onChange={(e) => handleParamChange('strength', parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <span className="text-xs text-gray-500">{advancedParams.strength}</span>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Seed
                  </label>
                  <input
                    type="number"
                    value={advancedParams.seed}
                    onChange={(e) => handleParamChange('seed', parseInt(e.target.value))}
                    className="w-full px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Prompt Input */}
        <div className="flex gap-2">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe how you want to evolve this artwork..."
            className="flex-1 resize-none rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            rows={2}
            disabled={evolveMutation.isPending}
          />
          <button
            type="submit"
            disabled={!prompt.trim() || evolveMutation.isPending}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Evolve
          </button>
        </div>
      </form>
    </div>
  );
}
