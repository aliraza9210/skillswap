"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyJWT = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const environment_1 = require("../config/environment");
const ApiError_1 = require("../utils/ApiError");
const User_model_1 = require("../models/User.model");
const asyncHandler_1 = require("../utils/asyncHandler");
exports.verifyJWT = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token)
        throw new ApiError_1.ApiError(401, 'Unauthorized');
    try {
        const decoded = jsonwebtoken_1.default.verify(token, environment_1.config.JWT_SECRET);
        const user = await User_model_1.User.findById(decoded.id).select('_id role email');
        if (!user)
            throw new ApiError_1.ApiError(401, 'Invalid token');
        req.user = user;
        next();
    }
    catch (error) {
        throw new ApiError_1.ApiError(401, 'Invalid or expired token');
    }
});
//# sourceMappingURL=auth.middleware.js.map