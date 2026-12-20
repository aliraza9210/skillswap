import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { User } from '../models/User.model';
import { Agreement } from '../models/Agreement.model';
import { Session } from '../models/Session.model';
import { Lecture } from '../models/Lecture.model';
import { Report } from '../models/Report.model';
import { Skill } from '../models/Skill.model';
import { Category } from '../models/Category.model';
import { ActivityLog } from '../models/ActivityLog.model';
import { getPagination, buildPaginationMeta } from '../utils/pagination';

export const getStats = asyncHandler(async (_req: Request, res: Response) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    totalUsers,
    activeUsers,
    newUsersThisMonth,
    totalAgreements,
    activeAgreements,
    completedAgreements,
    totalSessions,
    completedSessions,
    totalLectures,
    pendingReports,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ isActive: true, isSuspended: false }),
    User.countDocuments({ createdAt: { $gte: startOfMonth } }),
    Agreement.countDocuments(),
    Agreement.countDocuments({ status: 'active' }),
    Agreement.countDocuments({ status: 'completed' }),
    Session.countDocuments(),
    Session.countDocuments({ status: 'completed' }),
    Lecture.countDocuments(),
    Report.countDocuments({ status: 'pending' }),
  ]);

  res.json(
    new ApiResponse(200, {
      totalUsers,
      activeUsers,
      newUsersThisMonth,
      totalAgreements,
      activeAgreements,
      completedAgreements,
      totalSessions,
      completedSessions,
      totalLectures,
      pendingReports,
    }, 'Admin statistics retrieved')
  );
});

export const getUsers = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit, skip } = getPagination(req.query);
  const { search, role, status } = req.query;

  const query: Record<string, any> = {};
  if (role) query.role = role;
  if (status === 'suspended') query.isSuspended = true;
  if (status === 'active') {
    query.isSuspended = false;
    query.isActive = true;
  }
  if (search) {
    const regex = new RegExp(search as string, 'i');
    query.$or = [{ 'profile.fullName': regex }, { username: regex }, { email: regex }];
  }

  const [users, total] = await Promise.all([
    User.find(query)
      .select('-passwordHash -refreshToken')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    User.countDocuments(query),
  ]);

  res.json(new ApiResponse(200, { users, meta: buildPaginationMeta(total, page, limit) }, 'Users retrieved'));
});

export const suspendUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { reason } = req.body;

  const user = await User.findByIdAndUpdate(
    id,
    { isSuspended: true, suspendedReason: reason || 'Suspended by administrator' },
    { new: true }
  );
  if (!user) throw new ApiError(404, 'User not found');

  await ActivityLog.create({
    user: req.user!._id,
    action: 'admin_user_suspended',
    targetType: 'user',
    targetId: user._id,
    metadata: { reason },
  });

  res.json(new ApiResponse(200, { user }, 'User suspended'));
});

export const unsuspendUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const user = await User.findByIdAndUpdate(
    id,
    { isSuspended: false, $unset: { suspendedReason: 1 } },
    { new: true }
  );
  if (!user) throw new ApiError(404, 'User not found');

  await ActivityLog.create({
    user: req.user!._id,
    action: 'admin_user_unsuspended',
    targetType: 'user',
    targetId: user._id,
  });

  res.json(new ApiResponse(200, { user }, 'User unsuspended'));
});

export const verifyUserManually = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await User.findByIdAndUpdate(
    id,
    { 'verification.email': true, 'verification.phone': true },
    { new: true }
  );
  if (!user) throw new ApiError(404, 'User not found');

  res.json(new ApiResponse(200, { user }, 'User marked as verified'));
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  await User.findByIdAndUpdate(id, { isActive: false });

  await ActivityLog.create({
    user: req.user!._id,
    action: 'admin_user_deleted',
    targetType: 'user',
    targetId: id as any,
  });

  res.json(new ApiResponse(200, {}, 'User deactivated'));
});

export const getReports = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit, skip } = getPagination(req.query);
  const { status } = req.query;

  const query: Record<string, any> = {};
  if (status) query.status = status;

  const [reports, total] = await Promise.all([
    Report.find(query)
      .populate('reporter', 'profile username email')
      .populate('resolvedBy', 'profile username')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Report.countDocuments(query),
  ]);

  res.json(new ApiResponse(200, { reports, meta: buildPaginationMeta(total, page, limit) }, 'Reports retrieved'));
});

export const resolveReport = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, resolution } = req.body;

  const report = await Report.findByIdAndUpdate(
    id,
    {
      status,
      resolution,
      resolvedBy: req.user!._id,
      resolvedAt: new Date(),
    },
    { new: true }
  );
  if (!report) throw new ApiError(404, 'Report not found');

  res.json(new ApiResponse(200, { report }, 'Report updated'));
});

export const getAnalytics = asyncHandler(async (_req: Request, res: Response) => {
  // Aggregate user growth over past 6 months
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);

  const popularSkills = await Skill.find({ isActive: true })
    .sort({ popularity: -1 })
    .limit(6)
    .select('name popularity')
    .lean();

  const exchangeStats = [
    { name: 'Active', count: await Agreement.countDocuments({ status: 'active' }) },
    { name: 'Completed', count: await Agreement.countDocuments({ status: 'completed' }) },
    { name: 'Pending', count: await Agreement.countDocuments({ status: 'pending_acceptance' }) },
    { name: 'Cancelled', count: await Agreement.countDocuments({ status: 'cancelled' }) },
  ];

  res.json(
    new ApiResponse(200, {
      popularSkills,
      exchangeStats,
    }, 'Analytics retrieved')
  );
});
