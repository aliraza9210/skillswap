import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { config } from '../config/environment';
import { ApiError } from '../utils/ApiError';
import { User } from '../models/User.model';
import { asyncHandler } from '../utils/asyncHandler';

export const verifyJWT = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) throw new ApiError(401, 'Unauthorized');

  try {
    const decoded: any = jwt.verify(token, config.JWT_SECRET);
    const user = await User.findById(decoded.id).select('_id role email');
    if (!user) throw new ApiError(401, 'Invalid token');
    
    // Plain object with a string _id: controllers compare ids with ===,
    // and a Mongoose ObjectId never equals its string form.
    req.user = { _id: user._id.toString(), role: user.role, email: user.email } as any;
    next();
  } catch (error) {
    throw new ApiError(401, 'Invalid or expired token');
  }
});
