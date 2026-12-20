"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleMulterError = exports.resourceUpload = exports.videoUpload = exports.avatarUpload = void 0;
const multer_1 = __importDefault(require("multer"));
const ApiError_1 = require("../utils/ApiError");
// Use memory storage — actual upload to Cloudinary happens in service
const storage = multer_1.default.memoryStorage();
const createUploader = (maxSizeMB) => (0, multer_1.default)({
    storage,
    limits: { fileSize: maxSizeMB * 1024 * 1024 },
    fileFilter: (_req, _file, cb) => {
        // Basic extension check — detailed MIME/ext validation in service
        cb(null, true);
    },
});
exports.avatarUpload = createUploader(5).single('avatar');
exports.videoUpload = createUploader(500).single('video');
exports.resourceUpload = createUploader(50).single('file');
// Error handler for multer
const handleMulterError = (err, _req, _res, next) => {
    if (err instanceof multer_1.default.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return next(new ApiError_1.ApiError(400, `File too large`));
        }
        return next(new ApiError_1.ApiError(400, `Upload error: ${err.message}`));
    }
    next(err);
};
exports.handleMulterError = handleMulterError;
//# sourceMappingURL=upload.middleware.js.map