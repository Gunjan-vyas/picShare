import React, { useRef, useState } from 'react';

const DropZone = ({ onFilesSelected, isDragActive, onDragStateChange, isMobile }) => {
  const fileInputRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFilesSelected(files);
    }
    // Reset input to allow selecting same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragActive) {
      onDragStateChange(true);
    }
    setIsHovered(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDragStateChange(false);
    setIsHovered(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDragStateChange(false);
    setIsHovered(false);

    const files = Array.from(e.dataTransfer.files || []);
    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  const handleMobileGallery = () => {
    fileInputRef.current?.click();
  };

  const baseClasses = "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200";
  const hoverClasses = isHovered || isDragActive 
    ? "border-blue-500 bg-blue-50 scale-105" 
    : "border-gray-300 hover:border-blue-400 hover:bg-gray-50";

  return (
    <div className="w-full">
      <div
        className={`${baseClasses} ${hoverClasses}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
        
        <div className="flex flex-col items-center justify-center space-y-4">
          <svg
            className="w-16 h-16 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          
          <div>
            <p className="text-lg font-semibold text-gray-700">
              {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
            </p>
            <p className="text-sm text-gray-500 mt-2">or</p>
            <button
              type="button"
              className="mt-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
            >
              Browse Files
            </button>
          </div>
          
          <p className="text-xs text-gray-400">
            Supports: JPG, PNG, GIF, WEBP (Max 5MB per file)
          </p>
        </div>
      </div>

      {isMobile && (
        <button
          type="button"
          className="mt-4 w-full px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          onClick={handleMobileGallery}
        >
          📷 Upload from Gallery
        </button>
      )}
    </div>
  );
};

export default DropZone;

