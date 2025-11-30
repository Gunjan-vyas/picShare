import React from 'react';
import FileItem from './FileItem';

const FileList = ({ files, onRemove, onRetry }) => {
  if (files.length === 0) {
    return null;
  }

  const overallProgress = files.length > 0
    ? Math.round(
        files
          .filter(f => f.status === 'uploading' || f.status === 'success')
          .reduce((sum, f) => sum + (f.progress || (f.status === 'success' ? 100 : 0)), 0) /
        files.length
      )
    : 0;

  const hasUploading = files.some(f => f.status === 'uploading');

  return (
    <div className="mt-6 space-y-4">
      {/* Overall Progress */}
      {hasUploading && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-blue-900">Overall Progress</span>
            <span className="text-sm font-medium text-blue-900">{overallProgress}%</span>
          </div>
          <div className="w-full bg-blue-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* File List */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900">
          Selected Files ({files.length})
        </h3>
        {files.map((file) => (
          <FileItem
            key={file.id}
            file={file}
            onRemove={onRemove}
            onRetry={onRetry}
          />
        ))}
      </div>
    </div>
  );
};

export default FileList;

