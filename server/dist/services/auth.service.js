"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.createPasswordResetToken = exports.verifyEmail = exports.logoutUser = exports.refreshTokens = exports.loginUser = exports.registerUser = exports.hashToken = exports.generateSecureToken = exports.comparePasswords = exports.hashPassword = exports.generateRefreshToken = exports.generateAccessToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const crypto_1 = __importDefault(require("crypto"));
const environment_1 = require("../config/environment");
const ApiError_1 = require("../utils/ApiError");
const User_model_1 = require("../models/User.model");
const generateAccessToken = (userId, role) => {
    return jsonwebtoken_1.default.sign({ id: userId, role }, environment_1.config.JWT_SECRET, { expiresIn: '15m' });
};
exports.generateAccessToken = generateAccessToken;
const generateRefreshToken = (userId) => {
    return jsonwebtoken_1.default.sign({ id: userId }, environment_1.config.JWT_REFRESH_SECRET, { expiresIn: '7d' });
};
exports.generateRefreshToken = generateRefreshToken;
const hashPassword = async (password) => {
    return bcryptjs_1.default.hash(password, 12);
};
exports.hashPassword = hashPassword;
const comparePasswords = async (plain, hashed) => {
    return bcryptjs_1.default.compare(plain, hashed);
};
exports.comparePasswords = comparePasswords;
const generateSecureToken = () => {
    return crypto_1.default.randomBytes(32).toString('hex');
};
exports.generateSecureToken = generateSecureToken;
const hashToken = (token) => {
    return crypto_1.default.createHash('sha256').update(token).digest('hex');
};
exports.hashToken = hashToken;
const registerUser = async ({ email, username, password, fullName }) => {
    const existingEmail = await User_model_1.User.findOne({ email: email.toLowerCase() });
    if (existingEmail)
        throw new ApiError_1.ApiError(409, 'Email already registered');
    const existingUsername = await User_model_1.User.findOne({ username: username.toLowerCase() });
    if (existingUsername)
        throw new ApiError_1.ApiError(409, 'Username already taken');
    const passwordHash = await (0, exports.hashPassword)(password);
    const emailToken = (0, exports.generateSecureToken)();
    const emailTokenHashed = (0, exports.hashToken)(emailToken);
    const user = await User_model_1.User.create({
        email: email.toLowerCase(),
        username: username.toLowerCase(),
        passwordHash,
        profile: { fullName },
        verification: {
            email: false,
            emailToken: emailTokenHashed,
            emailTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
            phone: false,
        },
    });
    return { user, emailToken };
};
exports.registerUser = registerUser;
const loginUser = async ({ email, password }) => {
    const user = await User_model_1.User.findOne({ email: email.toLowerCase() }).select('+passwordHash +refreshToken');
    if (!user)
        throw new ApiError_1.ApiError(401, 'Invalid email or password');
    if (user.isSuspended)
        throw new ApiError_1.ApiError(403, 'Account suspended. Please contact support.');
    if (!user.isActive)
        throw new ApiError_1.ApiError(403, 'Account is inactive');
    const isMatch = await (0, exports.comparePasswords)(password, user.passwordHash);
    if (!isMatch)
        throw new ApiError_1.ApiError(401, 'Invalid email or password');
    user.lastActive = new Date();
    await user.save();
    const accessToken = (0, exports.generateAccessToken)(user._id.toString(), user.role);
    const refreshToken = (0, exports.generateRefreshToken)(user._id.toString());
    user.refreshToken = (0, exports.hashToken)(refreshToken);
    await user.save();
    return { user, accessToken, refreshToken };
};
exports.loginUser = loginUser;
const refreshTokens = async (refreshToken) => {
    let decoded;
    try {
        decoded = jsonwebtoken_1.default.verify(refreshToken, environment_1.config.JWT_REFRESH_SECRET);
    }
    catch {
        throw new ApiError_1.ApiError(401, 'Invalid refresh token');
    }
    const hashedToken = (0, exports.hashToken)(refreshToken);
    const user = await User_model_1.User.findOne({ _id: decoded.id, refreshToken: hashedToken }).select('+refreshToken');
    if (!user)
        throw new ApiError_1.ApiError(401, 'Invalid refresh token');
    if (user.isSuspended)
        throw new ApiError_1.ApiError(403, 'Account suspended');
    const newAccessToken = (0, exports.generateAccessToken)(user._id.toString(), user.role);
    const newRefreshToken = (0, exports.generateRefreshToken)(user._id.toString());
    user.refreshToken = (0, exports.hashToken)(newRefreshToken);
    await user.save();
    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
};
exports.refreshTokens = refreshTokens;
const logoutUser = async (userId) => {
    await User_model_1.User.findByIdAndUpdate(userId, { $unset: { refreshToken: 1 } });
};
exports.logoutUser = logoutUser;
const verifyEmail = async (token) => {
    const hashedToken = (0, exports.hashToken)(token);
    const user = await User_model_1.User.findOne({
        'verification.emailToken': hashedToken,
        'verification.emailTokenExpiry': { $gt: new Date() },
    }).select('+verification.emailToken +verification.emailTokenExpiry');
    if (!user)
        throw new ApiError_1.ApiError(400, 'Invalid or expired verification token');
    user.verification.email = true;
    user.verification.emailToken = undefined;
    user.verification.emailTokenExpiry = undefined;
    await user.save();
    return user;
};
exports.verifyEmail = verifyEmail;
const createPasswordResetToken = async (email) => {
    const user = await User_model_1.User.findOne({ email: email.toLowerCase() });
    if (!user)
        throw new ApiError_1.ApiError(404, 'No account with this email');
    const token = (0, exports.generateSecureToken)();
    const hashedToken = (0, exports.hashToken)(token);
    user.passwordResetToken = hashedToken;
    user.passwordResetExpiry = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();
    return { user, token };
};
exports.createPasswordResetToken = createPasswordResetToken;
const resetPassword = async (token, newPassword) => {
    const hashedToken = (0, exports.hashToken)(token);
    const user = await User_model_1.User.findOne({
        passwordResetToken: hashedToken,
        passwordResetExpiry: { $gt: new Date() },
    }).select('+passwordResetToken +passwordResetExpiry');
    if (!user)
        throw new ApiError_1.ApiError(400, 'Invalid or expired reset token');
    user.passwordHash = await (0, exports.hashPassword)(newPassword);
    user.passwordResetToken = undefined;
    user.passwordResetExpiry = undefined;
    user.refreshToken = undefined;
    await user.save();
    return user;
};
exports.resetPassword = resetPassword;
//# sourceMappingURL=auth.service.js.map