import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { User, IUser } from '../models/User.model';
import { Availability } from '../models/Availability.model';
import { uploadService } from '../services/upload.service';
import { validateFile } from '../utils/fileValidator';
import { getPagination, buildPaginationMeta } from '../utils/pagination';

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.user!._id)
    .populate('skillsTeach', 'name slug category icon')
    .populate('skillsLearn', 'name slug category icon')
    .lean();

  if (!user) throw new ApiError(404, 'User not found');

  res.json(new ApiResponse(200, { user }, 'Profile retrieved'));
});

export const updateMe = asyncHandler(async (req: Request, res: Response) => {
  const updates: Record<string, any> = {};
  const { fullName, bio, location, timezone, languages, experience, education, profession, linkedin, github, website, portfolio } = req.body;

  if (fullName !== undefined) updates['profile.fullName'] = fullName;
  if (bio !== undefined) updates['profile.bio'] = bio;
  if (location !== undefined) updates['profile.location'] = location;
  if (timezone !== undefined) updates['profile.timezone'] = timezone;
  if (languages !== undefined) updates['profile.languages'] = languages;
  if (experience !== undefined) updates['profile.experience'] = experience;
  if (education !== undefined) updates['profile.education'] = education;
  if (profession !== undefined) updates['profile.profession'] = profession;
  if (linkedin !== undefined) updates['profile.linkedin'] = linkedin;
  if (github !== undefined) updates['profile.github'] = github;
  if (website !== undefined) updates['profile.website'] = website;
  if (portfolio !== undefined) updates['profile.portfolio'] = portfolio;

  const user = await User.findByIdAndUpdate(
    req.user!._id,
    { $set: updates },
    { new: true, runValidators: true }
  ).populate('skillsTeach', 'name slug').populate('skillsLearn', 'name slug');

  const isComplete = !!(
    user?.profile?.fullName &&
    user?.profile?.bio &&
    user?.skillsTeach && user.skillsTeach.length > 0 &&
    user?.skillsLearn && user.skillsLearn.length > 0
  );
  if (user && (user as any).isProfileComplete !== isComplete) {
    (user as any).isProfileComplete = isComplete;
    await user.save();
  }

  res.json(new ApiResponse(200, { user }, 'Profile updated'));
});

export const uploadAvatar = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) throw new ApiError(400, 'No file uploaded');

  const validation = validateFile(req.file.originalname, req.file.mimetype, 'avatar');
  if (!validation.valid) throw new ApiError(400, validation.error!);

  const result = await uploadService.uploadImage(req.file.buffer, 'skillswap/avatars');

  const user = await User.findByIdAndUpdate(
    req.user!._id,
    { 'profile.avatarUrl': result.url },
    { new: true }
  );

  res.json(new ApiResponse(200, { avatarUrl: result.url, user }, 'Avatar uploaded'));
});

export const updateSkills = asyncHandler(async (req: Request, res: Response) => {
  const { skillsTeach, skillsLearn } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user!._id,
    { $set: { skillsTeach, skillsLearn } },
    { new: true }
  )
    .populate('skillsTeach', 'name slug category')
    .populate('skillsLearn', 'name slug category');

  const isComplete = !!(
    user?.profile?.fullName &&
    user?.skillsTeach && user.skillsTeach.length > 0 &&
    user?.skillsLearn && user.skillsLearn.length > 0
  );
  if (user && (user as any).isProfileComplete !== isComplete) {
    (user as any).isProfileComplete = isComplete;
    await user.save();
  }

  res.json(new ApiResponse(200, { user }, 'Skills updated'));
});

export const updateAvailability = asyncHandler(async (req: Request, res: Response) => {
  const { schedule, timezone } = req.body;

  const availability = await Availability.findOneAndUpdate(
    { user: req.user!._id },
    { schedule, timezone },
    { new: true, upsert: true }
  );

  res.json(new ApiResponse(200, { availability }, 'Availability updated'));
});

export const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id)
    .populate('skillsTeach', 'name slug category icon')
    .populate('skillsLearn', 'name slug category icon')
    .select('-passwordHash -refreshToken -verification.emailToken -verification.emailTokenExpiry -passwordResetToken -passwordResetExpiry')
    .lean();

  if (!user || !user.isActive) throw new ApiError(404, 'User not found');

  res.json(new ApiResponse(200, { user }, 'User profile retrieved'));
});

export const discoverUsers = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit, skip } = getPagination(req.query);
  const { search, experience, minRating, language, verified, skillId, sort } = req.query;

  const query: Record<string, any> = {
    _id: { $ne: req.user!._id },
    isActive: true,
    isSuspended: false,
  };

  if (search) {
    const regex = new RegExp(search as string, 'i');
    query.$or = [
      { 'profile.fullName': regex },
      { username: regex },
      { 'profile.profession': regex },
    ];
  }
  if (experience) query['profile.experience'] = experience;
  if (minRating) query['stats.rating'] = { $gte: Number(minRating) };
  if (language) query['profile.languages'] = language;
  if (verified === 'true') query['verification.email'] = true;
  if (skillId) query.$or = [{ skillsTeach: skillId }, { skillsLearn: skillId }];

  let sortOption: Record<string, any> = {};
  switch (sort) {
    case 'rating': sortOption = { 'stats.rating': -1 }; break;
    case 'exchanges': sortOption = { 'stats.completedExchanges': -1 }; break;
    case 'active': sortOption = { lastActive: -1 }; break;
    case 'newest': sortOption = { createdAt: -1 }; break;
    default: sortOption = { 'stats.rating': -1 };
  }

  const [users, total] = await Promise.all([
    User.find(query)
      .populate('skillsTeach', 'name slug category')
      .populate('skillsLearn', 'name slug category')
      .select('-passwordHash -refreshToken -verification.emailToken -passwordResetToken')
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .lean(),
    User.countDocuments(query),
  ]);

  res.json(
    new ApiResponse(200, {
      users,
      meta: buildPaginationMeta(total, page, limit),
    }, 'Users retrieved')
  );
});
