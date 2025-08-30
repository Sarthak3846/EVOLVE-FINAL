'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wand2, Download, Sparkles, RotateCcw, Settings, Image as ImageIcon } from 'lucide-react';
import { generateImageFromPrompt } from '@/data/mocks/images';

interface GeneratedImage {
  id: string;
  prompt: string;
  imageUrl: string;
  timestamp: Date;
}

export default function CreatePage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [prompt, setPrompt] = useState('A beautiful landscape with mountains and sunset, highly detailed, 4k');
  const [negativePrompt, setNegativePrompt] = useState('blurry, low quality, distorted, ugly');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [currentImage, setCurrentImage] = useState<string | null>(null);

  const generateImage = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    try {
      // Generate image using the AI function
      const generatedImageUrl = await generateImageFromPrompt(prompt);
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        prompt: prompt,
        imageUrl: generatedImageUrl,
        timestamp: new Date()
      };
      
      setGeneratedImages(prev => [newImage, ...prev]);
      setCurrentImage(generatedImageUrl);
      
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const evolveImage = async () => {
    if (!currentImage) return;
    
    setIsGenerating(true);
    
    try {
      // Generate evolved version
      const evolvedPrompt = `${prompt} (evolved with enhanced details)`;
      const evolvedImageUrl = await generateImageFromPrompt(evolvedPrompt);
      
      const evolvedImage: GeneratedImage = {
        id: Date.now().toString(),
        prompt: evolvedPrompt,
        imageUrl: evolvedImageUrl,
        timestamp: new Date()
      };
      
      setGeneratedImages(prev => [evolvedImage, ...prev]);
      setCurrentImage(evolvedImageUrl);
      
    } catch (error) {
      console.error('Evolution failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = (imageUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.download = filename;
    link.href = imageUrl;
    link.click();
  };

  const randomizePrompt = () => {
    const prompts = [
      'A majestic dragon flying over a medieval castle, highly detailed, 4k',
      'Futuristic city with flying cars and neon lights, cyberpunk style, 4k',
      'Underwater palace with coral gardens and sea creatures, fantasy art, 4k',
      'Space station orbiting a colorful nebula, sci-fi art, highly detailed, 4k',
      'Magical forest with glowing mushrooms and fairy lights, fantasy art, 4k'
    ];
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
  };

  return (
    <motion.div
      className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Create with AI
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Generate stunning images using Stable Diffusion and evolve them with prompts
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Controls */}
          <div className="space-y-6">
            {/* Prompt Input */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Prompt
                </label>
                <button
                  onClick={randomizePrompt}
                  className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  title="Randomize prompt"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full h-24 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Describe the image you want to generate..."
              />
              
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 mt-4">
                Negative Prompt
              </label>
              <textarea
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
                className="w-full h-20 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="What you don't want in the image..."
              />
            </div>

            {/* Advanced Parameters */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-4"
              >
                <Settings className="w-4 h-4" />
                Advanced Parameters
                <motion.div
                  animate={{ rotate: showAdvanced ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  ▶
                </motion.div>
              </button>

              <motion.div
                initial={false}
                animate={{ height: showAdvanced ? 'auto' : 0, opacity: showAdvanced ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-4 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Steps
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      defaultValue="50"
                      className="w-full"
                    />
                    <span className="text-sm text-gray-500">50</span>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Guidance Scale
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      step="0.5"
                      defaultValue="7.5"
                      className="w-full"
                    />
                    <span className="text-sm text-gray-500">7.5</span>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Width
                    </label>
                    <select
                      defaultValue="512"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                    >
                      <option value="512">512</option>
                      <option value="768">768</option>
                      <option value="1024">1024</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Height
                    </label>
                    <select
                      defaultValue="512"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                    >
                      <option value="512">512</option>
                      <option value="768">768</option>
                      <option value="1024">1024</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={generateImage}
                disabled={isGenerating}
                className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    Generate Image
                  </>
                )}
              </button>

              {currentImage && (
                <button
                  onClick={evolveImage}
                  disabled={isGenerating}
                  className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Evolving...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Evolve Image
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Right Panel - Image Display */}
          <div className="space-y-6">
            {/* Current Generated Image */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Generated Image
              </h3>
              
              {currentImage ? (
                <div className="space-y-4">
                  <div className="relative group">
                    <img
                      src={currentImage}
                      alt="Generated"
                      className="w-full h-auto rounded-lg shadow-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                        <button
                          onClick={() => downloadImage(currentImage, `evolv-${Date.now()}.png`)}
                          className="p-2 bg-white rounded-lg shadow-lg hover:bg-gray-100"
                        >
                          <Download className="w-5 h-5 text-gray-700" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => downloadImage(currentImage, `evolv-${Date.now()}.png`)}
                    className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4 mr-2 inline" />
                    Download
                  </button>
                </div>
              ) : (
                <div className="w-full h-64 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    <Wand2 className="w-12 h-12 mx-auto mb-2" />
                    <p>Generate an image to see it here</p>
                  </div>
                </div>
              )}
            </div>

            {/* Generation History */}
            {generatedImages.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Generation History
                </h3>
                <div className="space-y-3">
                  {generatedImages.slice(0, 3).map((gen) => (
                    <div key={gen.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <img
                        src={gen.imageUrl}
                        alt={gen.prompt}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {gen.prompt}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {gen.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      <button
                        onClick={() => setCurrentImage(gen.imageUrl)}
                        className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                      >
                        <ImageIcon className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
