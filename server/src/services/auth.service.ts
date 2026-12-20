import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { config } from '../config/environment';
import { ApiError } from '../utils/ApiError';
import { User, IUser } from '../models/User.model';

export const generateAccessToken = (userId: string, role: string): string => {
  return jwt.sign({ id: userId, role }, config.JWT_SECRET, { expiresIn: '15m' });
};

export const generateRefreshToken = (userId: string): string => {
  return jwt.sign({ id: userId }, config.JWT_REFRESH_SECRET, { expiresIn: '7d' });
};

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, 12);
};

export const comparePasswords = async (
  plain: string,
  hashed: string
): Promise<boolean> => {
  return bcrypt.compare(plain, hashed);
};

export const generateSecureToken = (): string => {
  return crypto.randomBytes(32).toString('hex');
};

export const hashToken = (token: string): string => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

interface RegisterInput {
  email: string;
  username: string;
  password: string;
  fullName: string;
}

export const registerUser = async ({ email, username, password, fullName }: RegisterInput) => {
  const existingEmail = await User.findOne({ email: email.toLowerCase() });
  if (existingEmail) throw new ApiError(409, 'Email already registered');

  const existingUsername = await User.findOne({ username: username.toLowerCase() });
  if (existingUsername) throw new ApiError(409, 'Username already taken');

  const passwordHash = await hashPassword(password);

  const emailToken = generateSecureToken();
  const emailTokenHashed = hashToken(emailToken);

  const user = await User.create({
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

interface LoginInput {
  email: string;
  password: string;
}

export const loginUser = async ({ email, password }: LoginInput) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    '+passwordHash +refreshToken'
  );

  if (!user) throw new ApiError(401, 'Invalid email or password');
  if (user.isSuspended) throw new ApiError(403, 'Account suspended. Please contact support.');
  if (!user.isActive) throw new ApiError(403, 'Account is inactive');

  const isMatch = await comparePasswords(password, user.passwordHash!);
  if (!isMatch) throw new ApiError(401, 'Invalid email or password');

  user.lastActive = new Date();
  await user.save();

  const accessToken = generateAccessToken(user._id.toString(), user.role);
  const refreshToken = generateRefreshToken(user._id.toString());

  user.refreshToken = hashToken(refreshToken);
  await user.save();

  return { user, accessToken, refreshToken };
};

export const refreshTokens = async (refreshToken: string) => {
  let decoded: any;
  try {
    decoded = jwt.verify(refreshToken, config.JWT_REFRESH_SECRET);
  } catch {
    throw new ApiError(401, 'Invalid refresh token');
  }

  const hashedToken = hashToken(refreshToken);
  const user = await User.findOne({ _id: decoded.id, refreshToken: hashedToken }).select(
    '+refreshToken'
  );
  if (!user) throw new ApiError(401, 'Invalid refresh token');
  if (user.isSuspended) throw new ApiError(403, 'Account suspended');

  const newAccessToken = generateAccessToken(user._id.toString(), user.role);
  const newRefreshToken = generateRefreshToken(user._id.toString());

  user.refreshToken = hashToken(newRefreshToken);
  await user.save();

  return { accessToken: newAccessToken, refreshToken: newRefreshToken };
};

export const logoutUser = async (userId: string) => {
  await User.findByIdAndUpdate(userId, { $unset: { refreshToken: 1 } });
};

export const verifyEmail = async (token: string) => {
  const hashedToken = hashToken(token);
  const user = await User.findOne({
    'verification.emailToken': hashedToken,
    'verification.emailTokenExpiry': { $gt: new Date() },
  }).select('+verification.emailToken +verification.emailTokenExpiry');

  if (!user) throw new ApiError(400, 'Invalid or expired verification token');

  user.verification.email = true;
  user.verification.emailToken = undefined;
  user.verification.emailTokenExpiry = undefined;
  await user.save();

  return user;
};

export const createPasswordResetToken = async (email: string) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) throw new ApiError(404, 'No account with this email');

  const token = generateSecureToken();
  const hashedToken = hashToken(token);

  user.passwordResetToken = hashedToken;
  user.passwordResetExpiry = new Date(Date.now() + 60 * 60 * 1000);
  await user.save();

  return { user, token };
};

export const resetPassword = async (token: string, newPassword: string) => {
  const hashedToken = hashToken(token);
  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpiry: { $gt: new Date() },
  }).select('+passwordResetToken +passwordResetExpiry');

  if (!user) throw new ApiError(400, 'Invalid or expired reset token');

  user.passwordHash = await hashPassword(newPassword);
  user.passwordResetToken = undefined;
  user.passwordResetExpiry = undefined;
  user.refreshToken = undefined;
  await user.save();

  return user;
};
