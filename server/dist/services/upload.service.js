"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadService = void 0;
const cloudinary_1 = __importDefault(require("../config/cloudinary"));
const ApiError_1 = require("../utils/ApiError");
const logger_1 = require("../utils/logger");
exports.uploadService = {
    async uploadImage(buffer, folder) {
        return new Promise((resolve, reject) => {
            const stream = cloudinary_1.default.uploader.upload_stream({ folder, resource_type: 'image', transformation: [{ quality: 'auto', fetch_format: 'auto' }] }, (error, result) => {
                if (error || !result)
                    return reject(new ApiError_1.ApiError(500, 'Image upload failed'));
                resolve({ url: result.secure_url, publicId: result.public_id });
            });
            stream.end(buffer);
        });
    },
    async uploadVideo(buffer, folder) {
        return new Promise((resolve, reject) => {
            const stream = cloudinary_1.default.uploader.upload_stream({ folder, resource_type: 'video' }, (error, result) => {
                if (error || !result)
                    return reject(new ApiError_1.ApiError(500, 'Video upload failed'));
                resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                    duration: result.duration,
                    size: result.bytes,
                    format: result.format,
                });
            });
            stream.end(buffer);
        });
    },
    async uploadFile(buffer, filename, folder) {
        return new Promise((resolve, reject) => {
            const stream = cloudinary_1.default.uploader.upload_stream({ folder, resource_type: 'raw', public_id: filename }, (error, result) => {
                if (error || !result)
                    return reject(new ApiError_1.ApiError(500, 'File upload failed'));
                resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                    size: result.bytes,
                    format: result.format,
                });
            });
            stream.end(buffer);
        });
    },
    async deleteFile(publicId, resourceType = 'image') {
        try {
            await cloudinary_1.default.uploader.destroy(publicId, { resource_type: resourceType });
        }
        catch (err) {
            logger_1.logger.error('Failed to delete Cloudinary file:', err);
        }
    },
    generateSignedUrl(publicId, expiresInSeconds = 4 * 60 * 60) {
        return cloudinary_1.default.url(publicId, {
            sign_url: true,
            expires_at: Math.floor(Date.now() / 1000) + expiresInSeconds,
            resource_type: 'video',
        });
    },
};
//# sourceMappingURL=upload.service.js.map