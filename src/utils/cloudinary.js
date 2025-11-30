// Cloudinary upload service
// Get credentials from environment variables or use defaults
const CLOUDINARY_UPLOAD_PRESET = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET || 'your_upload_preset';
const CLOUDINARY_CLOUD_NAME = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || 'your_cloud_name';
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

// Validate Cloudinary configuration
export const isCloudinaryConfigured = () => {
  return CLOUDINARY_CLOUD_NAME !== 'your_cloud_name' && 
         CLOUDINARY_UPLOAD_PRESET !== 'your_upload_preset' &&
         CLOUDINARY_CLOUD_NAME && 
         CLOUDINARY_UPLOAD_PRESET;
};

export const uploadToCloudinary = async (file, onProgress) => {
  // Check if Cloudinary is configured
  if (!isCloudinaryConfigured()) {
    throw new Error(
      'Cloudinary not configured! Please set REACT_APP_CLOUDINARY_CLOUD_NAME and REACT_APP_CLOUDINARY_UPLOAD_PRESET in your .env file. See README.md for setup instructions.'
    );
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable && onProgress) {
        const percentComplete = Math.round((e.loaded / e.total) * 100);
        onProgress(percentComplete);
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status === 200) {
        try {
          const response = JSON.parse(xhr.responseText);
          resolve(response);
        } catch (error) {
          reject(new Error('Failed to parse Cloudinary response'));
        }
      } else {
        // Try to parse error response
        let errorMessage = `Upload failed with status ${xhr.status}`;
        try {
          const errorResponse = JSON.parse(xhr.responseText);
          if (errorResponse.error?.message) {
            errorMessage = errorResponse.error.message;
          }
        } catch (e) {
          // Use default error message
        }
        
        // Common error messages
        if (xhr.status === 400) {
          errorMessage = 'Invalid request. Check your upload preset settings.';
        } else if (xhr.status === 401) {
          errorMessage = 'Unauthorized. Check your Cloudinary credentials.';
        } else if (xhr.status === 404) {
          errorMessage = `Cloud name "${CLOUDINARY_CLOUD_NAME}" not found. Check your cloud name.`;
        }
        
        reject(new Error(errorMessage));
      }
    });

    xhr.addEventListener('error', () => {
      reject(new Error('Upload failed due to network error. Check your internet connection.'));
    });

    xhr.addEventListener('abort', () => {
      reject(new Error('Upload was cancelled'));
    });

    xhr.open('POST', CLOUDINARY_URL);
    xhr.send(formData);
  });
};

