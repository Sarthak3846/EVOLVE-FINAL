'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Image as ImageIcon, User, Sparkles } from 'lucide-react';

interface SearchResult {
  id: string;
  type: 'artwork' | 'user' | 'prompt';
  title: string;
  description: string;
  image?: string;
  url: string;
}

export function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock search results
  const mockResults: SearchResult[] = [
    {
      id: '1',
      type: 'artwork',
      title: 'Galactic Dreamscape',
      description: 'A cosmic landscape with swirling nebulas',
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI2dhbGF4eSkiLz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iZ2FsYXh5IiB4MT0iMCIgeTE9IjAiIHgyPSI1MTIiIHkyPSI1MTIiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojNGY0NmU1O3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjUwJSIgc3R5bGU9InN0b3AtY29sb3I6IzVhMjFhNjtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojYzYyODNhO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxjaXJjbGUgY3g9IjEyMCIgY3k9IjE1MCIgcj0iMjAiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuOCIvPgo8Y2lyY2xlIGN4PSIzMDAiIGN5PSIyMDAiIHI9IjE1IiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjYiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iMTAwIiByPSIyNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC43Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjM1MCIgcj0iMTgiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuNSIvPgo8Y2lyY2xlIGN4PSIzNTAiIGN5PSIzMDAiIHI9IjIyIiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjkiLz4KPGNpcmNsZSBjeD0iNDUwIiBjeT0iNDAwIiByPSIyMCIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC40Ii8+Cjwvc3ZnPgo=',
      url: '/app/artwork/artwork-1'
    },
    {
      id: '2',
      type: 'artwork',
      title: 'Neon City Nights',
      description: 'Cyberpunk cityscape with neon lights',
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI2N5YmVycHVuaykiLz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iY3liZXJwdW5rIiB4MT0iMCIgeTE9IjAiIHgyPSI1MTIiIHkyPSI1MTIiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwO3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjUwJSIgc3R5bGU9InN0b3AtY29sb3I6IzFhMWExYTtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iMjAiIGZpbGw9IiNmZjAwODAiIG9wYWNpdHk9IjAuOSIvPgo8Y2lyY2xlIGN4PSIyMDAiIGN5PSIxNTAiIHI9IjE1IiBmaWxsPSIjMDBmZmZmIiBvcGFjaXR5PSIwLjgiLz4KPGNpcmNsZSBjeD0iMzAwIiBjeT0iMTAwIiByPSIyNSIgZmlsbD0iI2ZmMDA4MCIgb3BhY2l0eT0iMC43Ii8+CjxjaXJjbGUgY3g9IjQwMCIgY3k9IjIwMCIgcj0iMTgiIGZpbGw9IiMwMGZmZmYiIG9wYWNpdHk9IjAuNiIvPgo8Y2lyY2xlIGN4PSIxNTAiIGN5PSIzMDAiIHI9IjIyIiBmaWxsPSIjZmYwMDgwIiBvcGFjaXR5PSIwLjkiLz4KPGNpcmNsZSBjeT0iMzAwIiByPSIyMCIgZmlsbD0iIzAwZmZmZiIgb3BhY2l0eT0iMC40Ii8+CjxjaXJjbGUgY3g9IjQ1MCIgY3k9IjQwMCIgcj0iMjAiIGZpbGw9IiNmZjAwODAiIG9wYWNpdHk9IjAuNSIvPgo8L3N2Zz4K',
      url: '/app/artwork/artwork-2'
    },
    {
      id: '3',
      type: 'user',
      title: 'Elizabeth Gatalskaya',
      description: 'AI artist and digital creator',
      image: '/assets/avatar-placeholder.jpg',
      url: '/app/profile/elizabeth'
    },
    {
      id: '4',
      type: 'prompt',
      title: 'Cosmic landscape prompt',
      description: 'A beautiful landscape with mountains and sunset',
      url: '/app/create'
    }
  ];

  useEffect(() => {
    if (query.trim()) {
      setIsSearching(true);
      // Simulate search delay
      const timer = setTimeout(() => {
        const filtered = mockResults.filter(result =>
          result.title.toLowerCase().includes(query.toLowerCase()) ||
          result.description.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
        setIsSearching(false);
      }, 300);
      
      return () => clearTimeout(timer);
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'artwork':
        return <ImageIcon className="w-4 h-4" />;
      case 'user':
        return <User className="w-4 h-4" />;
      case 'prompt':
        return <Sparkles className="w-4 h-4" />;
      default:
        return <Search className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'artwork':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'user':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'prompt':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="fixed inset-x-4 top-20 mx-auto max-w-2xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700">
              {/* Search Input */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search artworks, users, prompts..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    autoFocus
                  />
                  <button
                    onClick={onClose}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Search Results */}
              <div className="max-h-96 overflow-y-auto">
                {isSearching ? (
                  <div className="p-8 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500 mx-auto mb-4"></div>
                    <p className="text-gray-500 dark:text-gray-400">Searching...</p>
                  </div>
                ) : query.trim() && results.length > 0 ? (
                  <div className="p-2">
                    {results.map((result) => (
                      <motion.a
                        key={result.id}
                        href={result.url}
                        className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors group"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        {result.image ? (
                          <img
                            src={result.image}
                            alt={result.title}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                            {getTypeIcon(result.type)}
                          </div>
                        )}
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(result.type)}`}>
                              {result.type}
                            </span>
                            <h3 className="font-medium text-gray-900 dark:text-white truncate group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                              {result.title}
                            </h3>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                            {result.description}
                          </p>
                        </div>
                        
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Search className="w-4 h-4 text-gray-400" />
                        </div>
                      </motion.a>
                    ))}
                  </div>
                ) : query.trim() ? (
                  <div className="p-8 text-center">
                    <Search className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No results found
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Try adjusting your search terms
                    </p>
                  </div>
                ) : (
                  <div className="p-8 text-center">
                    <Search className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      Start searching
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Search for artworks, users, or prompts
                    </p>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-600 rounded-lg transition-colors">
                    <ImageIcon className="w-4 h-4 inline mr-2" />
                    Browse Gallery
                  </button>
                  <button className="flex-1 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-600 rounded-lg transition-colors">
                    <Sparkles className="w-4 h-4 inline mr-2" />
                    Create New
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
