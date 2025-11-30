import React from 'react';
import { formatFileSize } from '../utils/fileValidation';

const FileItem = ({ file, onRemove, onRetry }) => {
  const getStatusColor = () => {
    switch (file.status) {
      case 'success':
        return 'text-green-600 bg-green-50';
      case 'error':
        return 'text-red-600 bg-red-50';
      case 'uploading':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = () => {
    switch (file.status) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'uploading':
        return '⟳';
      default:
        return '○';
    }
  };

  return (
    <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
      {/* Thumbnail */}
      <div className="flex-shrink-0 w-16 h-16 rounded overflow-hidden bg-gray-100">
        {file.preview ? (
          <img
            src={file.preview}
            alt={file.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      {/* File Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
        <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
        
        {/* Progress Bar */}
        {file.status === 'uploading' && file.progress !== undefined && (
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${file.progress}%` }}
            />
          </div>
        )}

        {/* Error Message */}
        {file.status === 'error' && file.error && (
          <p className="text-xs text-red-600 mt-1">{file.error}</p>
        )}

        {/* Uploaded URL Link */}
        {file.status === 'success' && file.url && (
          <div className="mt-2 flex items-center space-x-2">
            <a
              href={file.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:text-blue-800 hover:underline flex items-center space-x-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>View Image</span>
            </a>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(file.url);
                // Show temporary feedback
                const btn = e.target.closest('button');
                const originalText = btn.innerHTML;
                btn.innerHTML = '✓ Copied!';
                btn.className = 'text-xs text-green-600 px-2 py-1 rounded';
                setTimeout(() => {
                  btn.innerHTML = originalText;
                  btn.className = 'text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded';
                }, 2000);
              }}
              className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded"
              title="Copy link"
            >
              📋 Copy Link
            </button>
          </div>
        )}
      </div>

      {/* Status & Actions */}
      <div className="flex items-center space-x-2">
        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor()}`}>
          {getStatusIcon()} {file.status || 'pending'}
        </span>
        
        {file.status === 'error' && onRetry && (
          <button
            onClick={() => onRetry(file.id)}
            className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Retry
          </button>
        )}
        
        <button
          onClick={() => onRemove(file.id)}
          className="p-1 text-gray-400 hover:text-red-600 transition-colors"
          aria-label="Remove file"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default FileItem;

