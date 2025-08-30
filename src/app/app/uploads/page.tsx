'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Image as ImageIcon, Trash2, Eye, Download, Plus } from 'lucide-react';

interface UploadedImage {
  id: string;
  name: string;
  url: string;
  size: string;
  uploadedAt: Date;
  status: 'processing' | 'completed' | 'failed';
}

export default function UploadsPage() {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([
    {
      id: '1',
      name: 'galaxy-artwork.jpg',
      url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI2dhbGF4eSkiLz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iZ2FsYXh5IiB4MT0iMCIgeTE9IjAiIHgyPSI1MTIiIHkyPSI1MTIiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojNGY0NmU1O3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjUwJSIgc3R5bGU9InN0b3AtY29sb3I6IzVhMjFhNjtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojYzYyODNhO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxjaXJjbGUgY3g9IjEyMCIgY3k9IjE1MCIgcj0iMjAiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuOCIvPgo8Y2lyY2xlIGN4PSIzMDAiIGN5PSIyMDAiIHI9IjE1IiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjYiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iMTAwIiByPSIyNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC43Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjM1MCIgcj0iMTgiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuNSIvPgo8Y2lyY2xlIGN4PSIzNTAiIGN5PSIzMDAiIHI9IjIyIiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjkiLz4KPGNpcmNsZSBjeD0iNDUwIiBjeT0iNDAwIiByPSIyMCIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC40Ii8+Cjwvc3ZnPgo=',
      size: '2.4 MB',
      uploadedAt: new Date('2024-01-15'),
      status: 'completed'
    },
    {
      id: '2',
      name: 'neon-city.png',
      url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI2N5YmVycHVuaykiLz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iY3liZXJwdW5rIiB4MT0iMCIgeTE9IjAiIHgyPSI1MTIiIHkyPSI1MTIiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwO3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjUwJSIgc3R5bGU9InN0b3AtY29sb3I6IzFhMWExYTtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iMjAiIGZpbGw9IiNmZjAwODAiIG9wYWNpdHk9IjAuOSIvPgo8Y2lyY2xlIGN4PSIyMDAiIGN5PSIxNTAiIHI9IjE1IiBmaWxsPSIjMDBmZmZmIiBvcGFjaXR5PSIwLjgiLz4KPGNpcmNsZSBjeD0iMzAwIiBjeT0iMTAwIiByPSIyNSIgZmlsbD0iI2ZmMDA4MCIgb3BhY2l0eT0iMC43Ii8+CjxjaXJjbGUgY3g9IjQwMCIgY3k9IjIwMCIgcj0iMTgiIGZpbGw9IiMwMGZmZmYiIG9wYWNpdHk9IjAuNiIvPgo8Y2lyY2xlIGN4PSIxNTAiIGN5PSIzMDAiIHI9IjIyIiBmaWxsPSIjZmYwMDgwIiBvcGFjaXR5PSIwLjkiLz4KPGNpcmNsZSBjeD0iMzUwIiBjeT0iMzAwIiByPSIyMCIgZmlsbD0iIzAwZmZmZiIgb3BhY2l0eT0iMC40Ii8+CjxjaXJjbGUgY3g9IjQ1MCIgY3k9IjQwMCIgcj0iMjAiIGZpbGw9IiNmZjAwODAiIG9wYWNpdHk9IjAuNSIvPgo8L3N2Zz4K',
      size: '1.8 MB',
      uploadedAt: new Date('2024-01-14'),
      status: 'completed'
    }
  ]);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    setIsUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      const newImages: UploadedImage[] = Array.from(files).map((file, index) => ({
        id: Date.now().toString() + index,
        name: file.name,
        url: URL.createObjectURL(file),
        size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
        uploadedAt: new Date(),
        status: 'completed' as const
      }));
      
      setUploadedImages(prev => [...newImages, ...prev]);
      setIsUploading(false);
    }, 2000);
  };

  const deleteImage = (id: string) => {
    setUploadedImages(prev => prev.filter(img => img.id !== id));
  };

  const openFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <motion.div
      className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Manage Uploads
          </h1>
          <button
            onClick={openFileInput}
            className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Upload New
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-xl p-8 text-center mb-8 transition-colors ${
            dragActive
              ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Drag and drop images here
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            or click to browse files
          </p>
          <button
            onClick={openFileInput}
            className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-6 py-2 rounded-lg transition-colors"
          >
            Choose Files
          </button>
        </div>

        {/* Upload Progress */}
        {isUploading && (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-500"></div>
              <span className="text-gray-700 dark:text-gray-300">Uploading images...</span>
            </div>
          </div>
        )}

        {/* Uploaded Images */}
        {uploadedImages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {uploadedImages.map((image) => (
              <motion.div
                key={image.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative group">
                  <img
                    src={image.url}
                    alt={image.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                      <button className="p-2 bg-white rounded-lg shadow-lg hover:bg-gray-100">
                        <Eye className="w-5 h-5 text-gray-700" />
                      </button>
                      <button className="p-2 bg-white rounded-lg shadow-lg hover:bg-gray-100">
                        <Download className="w-5 h-5 text-gray-700" />
                      </button>
                      <button
                        onClick={() => deleteImage(image.id)}
                        className="p-2 bg-red-500 rounded-lg shadow-lg hover:bg-red-600"
                      >
                        <Trash2 className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900 dark:text-white truncate">
                      {image.name}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      image.status === 'completed' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : image.status === 'processing'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                        : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                    }`}>
                      {image.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <span>{image.size}</span>
                    <span>{image.uploadedAt.toLocaleDateString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-12 text-center shadow-sm">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
              No uploads yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start by uploading your first image to see it here
            </p>
            <button
              onClick={openFileInput}
              className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Upload Your First Image
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
