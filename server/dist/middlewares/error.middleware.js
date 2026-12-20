"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const zod_1 = require("zod");
const ApiError_1 = require("../utils/ApiError");
const logger_1 = require("../utils/logger");
const environment_1 = require("../config/environment");
const errorHandler = (err, req, res, _next) => {
    logger_1.logger.error(`${req.method} ${req.path} — ${err.message}`, {
        stack: err.stack,
        statusCode: err.statusCode,
    });
    if (err instanceof ApiError_1.ApiError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            errors: err.errors,
        });
    }
    if (err instanceof zod_1.ZodError) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: err.issues.map((e) => ({ field: e.path.join('.'), message: e.message })),
        });
    }
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors || {}).map((e) => ({
            field: e.path,
            message: e.message,
        }));
        return res.status(400).json({ success: false, message: 'Validation failed', errors });
    }
    if (err.name === 'CastError') {
        return res.status(400).json({ success: false, message: 'Invalid ID format' });
    }
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue || {})[0] || 'field';
        return res.status(409).json({
            success: false,
            message: `${field} already exists`,
        });
    }
    if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
    if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ success: false, message: 'Token expired' });
    }
    if (err.name === 'MulterError') {
        return res.status(400).json({ success: false, message: `Upload error: ${err.message}` });
    }
    const statusCode = err.statusCode || 500;
    const message = environment_1.config.NODE_ENV === 'production' ? 'Internal server error' : err.message;
    return res.status(statusCode).json({ success: false, message });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=error.middleware.js.map