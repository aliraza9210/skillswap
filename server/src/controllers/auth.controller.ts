import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import * as authService from '../services/auth.service';
import { emailService } from '../services/email.service';
import { config } from '../config/environment';

const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: config.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { email, username, password, fullName } = req.body;
  const { user, emailToken } = await authService.registerUser({ email, username, password, fullName });

  const accessToken = authService.generateAccessToken(user._id.toString(), user.role);
  const refreshToken = authService.generateRefreshToken(user._id.toString());

  user.refreshToken = authService.hashToken(refreshToken);
  await user.save();

  emailService.sendEmailVerification(user as any, emailToken).catch(() => {});
  emailService.sendWelcome(user as any).catch(() => {});

  res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);

  res.status(201).json(
    new ApiResponse(201, {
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
    }, 'Registration successful')
  );
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const { user, accessToken, refreshToken } = await authService.loginUser({ email, password });

  res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);

  res.json(
    new ApiResponse(200, {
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
    }, 'Login successful')
  );
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  if (req.user) {
    await authService.logoutUser(req.user._id);
  }
  res.clearCookie('refreshToken');
  res.json(new ApiResponse(200, {}, 'Logged out successfully'));
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;
  if (!refreshToken) throw new ApiError(401, 'Refresh token not found');

  const { accessToken, refreshToken: newRefresh } = await authService.refreshTokens(refreshToken);
  res.cookie('refreshToken', newRefresh, REFRESH_COOKIE_OPTIONS);

  res.json(new ApiResponse(200, { accessToken }, 'Token refreshed'));
});

export const verifyEmail = asyncHandler(async (req: Request, res: Response) => {
  const token = Array.isArray(req.params.token) ? req.params.token[0] : req.params.token;
  await authService.verifyEmail(token);
  res.json(new ApiResponse(200, {}, 'Email verified successfully'));
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const { email } = req.body;
  try {
    const { user, token } = await authService.createPasswordResetToken(email);
    emailService.sendPasswordReset(user as any, token).catch(() => {});
  } catch {
    // Always return success to prevent email enumeration
  }
  res.json(new ApiResponse(200, {}, 'If an account exists with this email, a reset link has been sent'));
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  const { token, password } = req.body;
  await authService.resetPassword(token, password);
  res.json(new ApiResponse(200, {}, 'Password reset successfully'));
});
