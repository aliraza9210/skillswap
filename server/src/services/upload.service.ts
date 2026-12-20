import cloudinary, { isCloudinaryConfigured } from '../config/cloudinary';
import { ApiError } from '../utils/ApiError';
import { logger } from '../utils/logger';

type UploadResult = {
  url: string;
  publicId: string;
  duration?: number;
  size?: number;
  format?: string;
};

const requireCloudinary = () => {
  if (!isCloudinaryConfigured) {
    throw new ApiError(503, 'Uploads are not configured on this server. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in server/.env to enable uploads.');
  }
};

export const uploadService = {
  async uploadImage(buffer: Buffer, folder: string): Promise<UploadResult> {
    requireCloudinary();
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder, resource_type: 'image', transformation: [{ quality: 'auto', fetch_format: 'auto' }] },
        (error, result) => {
          if (error || !result) return reject(new ApiError(500, 'Image upload failed'));
          resolve({ url: result.secure_url, publicId: result.public_id });
        }
      );
      stream.end(buffer);
    });
  },

  async uploadVideo(buffer: Buffer, folder: string): Promise<UploadResult> {
    requireCloudinary();
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder, resource_type: 'video' },
        (error, result) => {
          if (error || !result) return reject(new ApiError(500, 'Video upload failed'));
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            duration: result.duration,
            size: result.bytes,
            format: result.format,
          });
        }
      );
      stream.end(buffer);
    });
  },

  async uploadFile(buffer: Buffer, filename: string, folder: string): Promise<UploadResult> {
    requireCloudinary();
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder, resource_type: 'raw', public_id: filename },
        (error, result) => {
          if (error || !result) return reject(new ApiError(500, 'File upload failed'));
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            size: result.bytes,
            format: result.format,
          });
        }
      );
      stream.end(buffer);
    });
  },

  async deleteFile(publicId: string, resourceType: 'image' | 'video' | 'raw' = 'image') {
    try {
      await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
    } catch (err) {
      logger.error('Failed to delete Cloudinary file:', err);
    }
  },

  generateSignedUrl(publicId: string, expiresInSeconds = 4 * 60 * 60): string {
    return cloudinary.url(publicId, {
      sign_url: true,
      expires_at: Math.floor(Date.now() / 1000) + expiresInSeconds,
      resource_type: 'video',
    });
  },
};
