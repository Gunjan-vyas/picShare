import React from 'react';
import { isCloudinaryConfigured } from '../utils/cloudinary';

const ConfigWarning = () => {
  if (isCloudinaryConfigured()) {
    return null;
  }

  return (
    <div className="mb-6 p-4 bg-yellow-50 border-2 border-yellow-400 rounded-lg">
      <div className="flex items-start">
        <svg className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">
            Cloudinary Not Configured
          </h3>
          <p className="text-sm text-yellow-700 mb-3">
            Uploads will fail until you configure your Cloudinary credentials. 
            The API is currently using placeholder values.
          </p>
          <div className="text-sm text-yellow-700 space-y-1">
            <p><strong>Quick Setup:</strong></p>
            <ol className="list-decimal list-inside space-y-1 ml-2">
              <li>Create a free account at <a href="https://cloudinary.com/users/register/free" target="_blank" rel="noopener noreferrer" className="underline font-medium">cloudinary.com</a></li>
              <li>Get your Cloud Name from the dashboard</li>
              <li>Create an Upload Preset (set to "Unsigned")</li>
              <li>Create a <code className="bg-yellow-100 px-1 rounded">.env</code> file in the project root with:</li>
            </ol>
            <div className="bg-yellow-100 p-3 rounded mt-2 font-mono text-xs">
              <div>REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name</div>
              <div>REACT_APP_CLOUDINARY_UPLOAD_PRESET=your_preset_name</div>
            </div>
            <p className="mt-2">
              📖 See <code className="bg-yellow-100 px-1 rounded">CLOUDINARY_SETUP.md</code> for detailed instructions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigWarning;

