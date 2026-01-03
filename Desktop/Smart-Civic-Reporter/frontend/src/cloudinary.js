// Cloudinary Configuration
// Using unsigned upload preset (frontend-only, no backend required)

const CLOUDINARY_CONFIG = {
    cloudName: 'dxrikhuo4',
    uploadPreset: 'civic_upload',
    uploadUrl: 'https://api.cloudinary.com/v1_1/dxrikhuo4/image/upload'
};

/**
 * Upload image to Cloudinary using unsigned upload
 * @param {File} file - Image file to upload
 * @returns {Promise<string>} - Cloudinary secure_url
 */
export const uploadToCloudinary = async (file) => {
    try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
        formData.append('cloud_name', CLOUDINARY_CONFIG.cloudName);

        const response = await fetch(CLOUDINARY_CONFIG.uploadUrl, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error(`Upload failed with status: ${response.status}`);
        }

        const data = await response.json();

        if (!data.secure_url) {
            throw new Error('No secure_url in response');
        }

        return data.secure_url;
    } catch (error) {
        console.error('Cloudinary upload error:', error);
        throw new Error('Failed to upload image. Please try again.');
    }
};
