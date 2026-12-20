"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateQuery = exports.validate = void 0;
const zod_1 = require("zod");
const ApiError_1 = require("../utils/ApiError");
const validate = (schema) => {
    return (req, _res, next) => {
        try {
            req.body = schema.parse(req.body);
            next();
        }
        catch (err) {
            if (err instanceof zod_1.ZodError) {
                const errors = err.issues.map((e) => ({
                    field: e.path.join('.'),
                    message: e.message,
                }));
                return next(new ApiError_1.ApiError(400, 'Validation failed', errors));
            }
            next(err);
        }
    };
};
exports.validate = validate;
const validateQuery = (schema) => {
    return (req, _res, next) => {
        try {
            req.query = schema.parse(req.query);
            next();
        }
        catch (err) {
            if (err instanceof zod_1.ZodError) {
                const errors = err.issues.map((e) => ({
                    field: e.path.join('.'),
                    message: e.message,
                }));
                return next(new ApiError_1.ApiError(400, 'Query validation failed', errors));
            }
            next(err);
        }
    };
};
exports.validateQuery = validateQuery;
//# sourceMappingURL=validate.middleware.js.map