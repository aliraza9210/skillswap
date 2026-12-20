"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.forgotPassword = exports.verifyEmail = exports.refresh = exports.logout = exports.login = exports.register = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const authService = __importStar(require("../services/auth.service"));
const email_service_1 = require("../services/email.service");
const environment_1 = require("../config/environment");
const REFRESH_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: environment_1.config.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
};
exports.register = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { email, username, password, fullName } = req.body;
    const { user, emailToken } = await authService.registerUser({ email, username, password, fullName });
    const accessToken = authService.generateAccessToken(user._id.toString(), user.role);
    const refreshToken = authService.generateRefreshToken(user._id.toString());
    user.refreshToken = authService.hashToken(refreshToken);
    await user.save();
    email_service_1.emailService.sendEmailVerification(user, emailToken).catch(() => { });
    email_service_1.emailService.sendWelcome(user).catch(() => { });
    res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);
    res.status(201).json(new ApiResponse_1.ApiResponse(201, {
        user: {
            _id: user._id,
            email: user.email,
            username: user.username,
            role: user.role,
            profile: user.profile,
            isProfileComplete: user.isProfileComplete,
            verification: user.verification,
        },
        accessToken,
    }, 'Registration successful'));
});
exports.login = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { email, password } = req.body;
    const { user, accessToken, refreshToken } = await authService.loginUser({ email, password });
    res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);
    res.json(new ApiResponse_1.ApiResponse(200, {
        user: {
            _id: user._id,
            email: user.email,
            username: user.username,
            role: user.role,
            profile: user.profile,
            skillsTeach: user.skillsTeach,
            skillsLearn: user.skillsLearn,
            stats: user.stats,
            verification: user.verification,
            isProfileComplete: user.isProfileComplete,
        },
        accessToken,
    }, 'Login successful'));
});
exports.logout = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (req.user) {
        await authService.logoutUser(req.user._id);
    }
    res.clearCookie('refreshToken');
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'Logged out successfully'));
});
exports.refresh = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken)
        throw new ApiError_1.ApiError(401, 'Refresh token not found');
    const { accessToken, refreshToken: newRefresh } = await authService.refreshTokens(refreshToken);
    res.cookie('refreshToken', newRefresh, REFRESH_COOKIE_OPTIONS);
    res.json(new ApiResponse_1.ApiResponse(200, { accessToken }, 'Token refreshed'));
});
exports.verifyEmail = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const token = Array.isArray(req.params.token) ? req.params.token[0] : req.params.token;
    await authService.verifyEmail(token);
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'Email verified successfully'));
});
exports.forgotPassword = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { email } = req.body;
    try {
        const { user, token } = await authService.createPasswordResetToken(email);
        email_service_1.emailService.sendPasswordReset(user, token).catch(() => { });
    }
    catch {
        // Always return success to prevent email enumeration
    }
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'If an account exists with this email, a reset link has been sent'));
});
exports.resetPassword = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { token, password } = req.body;
    await authService.resetPassword(token, password);
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'Password reset successfully'));
});
//# sourceMappingURL=auth.controller.js.map