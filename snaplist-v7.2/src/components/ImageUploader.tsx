import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedImage: File | null;
  onClear: () => void;
  isGenerating: boolean;
}

export function ImageUploader({ onImageSelect, selectedImage, onClear, isGenerating }: ImageUploaderProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onImageSelect(acceptedFiles[0]);
    }
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1,
    disabled: isGenerating
  });

  const previewUrl = selectedImage ? URL.createObjectURL(selectedImage) : null;

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!selectedImage ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div
              {...getRootProps()}
              className={cn(
                "relative group cursor-pointer flex flex-col items-center justify-center w-full h-80 rounded-3xl border-2 border-dashed transition-all duration-300 ease-in-out",
                isDragActive 
                  ? "border-indigo-500 bg-indigo-50/50 scale-[0.99]" 
                  : "border-gray-200 bg-gray-50/50 hover:bg-gray-50 hover:border-gray-300"
              )}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                <div className={cn(
                  "p-4 rounded-full mb-4 transition-colors duration-300",
                  isDragActive ? "bg-indigo-100 text-indigo-600" : "bg-white shadow-sm text-gray-400 group-hover:text-indigo-500 group-hover:scale-110 transform transition-all"
                )}>
                  <Upload className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <p className="mb-2 text-lg font-medium text-gray-900">
                  {isDragActive ? "Drop it like it's hot!" : "Drop your product photo here"}
                </p>
                <p className="text-sm text-gray-500 max-w-xs mx-auto">
                  Support for JPG, PNG, WEBP. We'll analyze it instantly.
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full h-80 rounded-3xl overflow-hidden bg-gray-900 group shadow-md"
          >
            <img 
              src={previewUrl!} 
              alt="Preview" 
              className="w-full h-full object-contain bg-black/20 backdrop-blur-sm"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

            {/* Clear Button */}
            {!isGenerating && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClear();
                }}
                className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-md hover:bg-white text-gray-700 rounded-full shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Status Badge */}
            <div className="absolute bottom-4 left-4">
               <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full text-white text-xs font-medium border border-white/10">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{selectedImage.name}</span>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
