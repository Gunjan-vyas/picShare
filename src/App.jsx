import React, { useState, useCallback, useEffect } from 'react';
import DropZone from './components/DropZone';
import FileList from './components/FileList';
import ConfigWarning from './components/ConfigWarning';
import { validateFile } from './utils/fileValidation';
import { uploadToCloudinary } from './utils/cloudinary';

const App = () => {
  const [files, setFiles] = useState([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Clean up object URLs
  useEffect(() => {
    return () => {
      files.forEach(file => {
        if (file.preview) {
          URL.revokeObjectURL(file.preview);
        }
      });
    };
  }, [files]);

  const createFileObject = (file) => {
    const id = `${Date.now()}-${Math.random()}`;
    const preview = URL.createObjectURL(file);
    const validation = validateFile(file);

    return {
      id,
      file,
      name: file.name,
      size: file.size,
      preview,
      status: validation.isValid ? 'pending' : 'error',
      error: validation.isValid ? null : validation.errors.join(', '),
      progress: 0
    };
  };

  const handleFilesSelected = useCallback(async (selectedFiles) => {
    const newFiles = selectedFiles
      .filter(file => file.type.startsWith('image/'))
      .map(createFileObject);

    setFiles(prev => [...prev, ...newFiles]);

    // Auto-upload valid files
    const validFiles = newFiles.filter(f => f.status === 'pending');
    validFiles.forEach(fileObj => uploadFile(fileObj));
  }, []);

  const uploadFile = async (fileObj) => {
    // Update status to uploading
    setFiles(prev =>
      prev.map(f =>
        f.id === fileObj.id ? { ...f, status: 'uploading', progress: 0 } : f
      )
    );

    try {
      const result = await uploadToCloudinary(fileObj.file, (progress) => {
        setFiles(prev =>
          prev.map(f =>
            f.id === fileObj.id ? { ...f, progress } : f
          )
        );
      });

      // Upload successful
      setFiles(prev =>
        prev.map(f =>
          f.id === fileObj.id
            ? { ...f, status: 'success', progress: 100, url: result.secure_url }
            : f
        )
      );
    } catch (error) {
      // Upload failed
      setFiles(prev =>
        prev.map(f =>
          f.id === fileObj.id
            ? { ...f, status: 'error', error: error.message || 'Upload failed' }
            : f
        )
      );
    }
  };

  const handleRemove = useCallback((fileId) => {
    setFiles(prev => {
      const fileToRemove = prev.find(f => f.id === fileId);
      if (fileToRemove?.preview) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter(f => f.id !== fileId);
    });
  }, []);

  const handleRetry = useCallback((fileId) => {
    const fileObj = files.find(f => f.id === fileId);
    if (fileObj && fileObj.status === 'error') {
      uploadFile(fileObj);
    }
  }, [files]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
            📸 PicShare
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Upload your images with drag & drop
          </p>

          <ConfigWarning />

          <DropZone
            onFilesSelected={handleFilesSelected}
            isDragActive={isDragActive}
            onDragStateChange={setIsDragActive}
            isMobile={isMobile}
          />

          <FileList
            files={files}
            onRemove={handleRemove}
            onRetry={handleRetry}
          />

          {/* Success Message */}
          {files.length > 0 && files.every(f => f.status === 'success') && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium text-center mb-3">
                ✓ All files uploaded successfully!
              </p>
            </div>
          )}

          {/* Uploaded Images Gallery */}
          {files.filter(f => f.status === 'success' && f.url).length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                📷 Uploaded Images ({files.filter(f => f.status === 'success' && f.url).length})
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {files
                  .filter(f => f.status === 'success' && f.url)
                  .map((file) => (
                    <div key={file.id} className="relative group">
                      <a
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <img
                          src={file.url}
                          alt={file.name}
                          className="w-full h-32 object-cover rounded-lg border-2 border-gray-200 hover:border-blue-500 transition-all cursor-pointer"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all rounded-lg flex items-center justify-center">
                          <span className="text-white opacity-0 group-hover:opacity-100 text-xs font-medium">
                            Click to View
                          </span>
                        </div>
                      </a>
                      <div className="mt-2">
                        <p className="text-xs text-gray-600 truncate" title={file.name}>
                          {file.name}
                        </p>
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:underline break-all"
                        >
                          View Full Size
                        </a>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;

