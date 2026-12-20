"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_1 = require("cloudinary");
const environment_1 = require("./environment");
const logger_1 = require("../utils/logger");
if (environment_1.config.CLOUDINARY_CLOUD_NAME && environment_1.config.CLOUDINARY_API_KEY && environment_1.config.CLOUDINARY_API_SECRET) {
    cloudinary_1.v2.config({
        cloud_name: environment_1.config.CLOUDINARY_CLOUD_NAME,
        api_key: environment_1.config.CLOUDINARY_API_KEY,
        api_secret: environment_1.config.CLOUDINARY_API_SECRET,
    });
    logger_1.logger.info('Cloudinary configured successfully');
}
else {
    logger_1.logger.warn('Cloudinary credentials missing, upload features will not work');
}
exports.default = cloudinary_1.v2;
//# sourceMappingURL=cloudinary.js.map