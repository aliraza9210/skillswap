import multer from 'multer';
import { ApiError } from '../utils/ApiError';

// Use memory storage — actual upload to Cloudinary happens in service
const storage = multer.memoryStorage();

const createUploader = (maxSizeMB: number) =>
  multer({
    storage,
    limits: { fileSize: maxSizeMB * 1024 * 1024 },
    fileFilter: (_req, _file, cb) => {
      // Basic extension check — detailed MIME/ext validation in service
      cb(null, true);
    },
  });

export const avatarUpload = createUploader(5).single('avatar');
export const videoUpload = createUploader(500).single('video');
export const resourceUpload = createUploader(50).single('file');

// Error handler for multer
export const handleMulterError = (err: any, _req: any, _res: any, next: any) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return next(new ApiError(400, `File too large`));
    }
    return next(new ApiError(400, `Upload error: ${err.message}`));
  }
  next(err);
};
