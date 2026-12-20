"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalytics = exports.resolveReport = exports.getReports = exports.deleteUser = exports.verifyUserManually = exports.unsuspendUser = exports.suspendUser = exports.getUsers = exports.getStats = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const User_model_1 = require("../models/User.model");
const Agreement_model_1 = require("../models/Agreement.model");
const Session_model_1 = require("../models/Session.model");
const Lecture_model_1 = require("../models/Lecture.model");
const Report_model_1 = require("../models/Report.model");
const Skill_model_1 = require("../models/Skill.model");
const ActivityLog_model_1 = require("../models/ActivityLog.model");
const pagination_1 = require("../utils/pagination");
exports.getStats = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const [totalUsers, activeUsers, newUsersThisMonth, totalAgreements, activeAgreements, completedAgreements, totalSessions, completedSessions, totalLectures, pendingReports,] = await Promise.all([
        User_model_1.User.countDocuments(),
        User_model_1.User.countDocuments({ isActive: true, isSuspended: false }),
        User_model_1.User.countDocuments({ createdAt: { $gte: startOfMonth } }),
        Agreement_model_1.Agreement.countDocuments(),
        Agreement_model_1.Agreement.countDocuments({ status: 'active' }),
        Agreement_model_1.Agreement.countDocuments({ status: 'completed' }),
        Session_model_1.Session.countDocuments(),
        Session_model_1.Session.countDocuments({ status: 'completed' }),
        Lecture_model_1.Lecture.countDocuments(),
        Report_model_1.Report.countDocuments({ status: 'pending' }),
    ]);
    res.json(new ApiResponse_1.ApiResponse(200, {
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
    }, 'Admin statistics retrieved'));
});
exports.getUsers = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { page, limit, skip } = (0, pagination_1.getPagination)(req.query);
    const { search, role, status } = req.query;
    const query = {};
    if (role)
        query.role = role;
    if (status === 'suspended')
        query.isSuspended = true;
    if (status === 'active') {
        query.isSuspended = false;
        query.isActive = true;
    }
    if (search) {
        const regex = new RegExp(search, 'i');
        query.$or = [{ 'profile.fullName': regex }, { username: regex }, { email: regex }];
    }
    const [users, total] = await Promise.all([
        User_model_1.User.find(query)
            .select('-passwordHash -refreshToken')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        User_model_1.User.countDocuments(query),
    ]);
    res.json(new ApiResponse_1.ApiResponse(200, { users, meta: (0, pagination_1.buildPaginationMeta)(total, page, limit) }, 'Users retrieved'));
});
exports.suspendUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const { reason } = req.body;
    const user = await User_model_1.User.findByIdAndUpdate(id, { isSuspended: true, suspendedReason: reason || 'Suspended by administrator' }, { new: true });
    if (!user)
        throw new ApiError_1.ApiError(404, 'User not found');
    await ActivityLog_model_1.ActivityLog.create({
        user: req.user._id,
        action: 'admin_user_suspended',
        targetType: 'user',
        targetId: user._id,
        metadata: { reason },
    });
    res.json(new ApiResponse_1.ApiResponse(200, { user }, 'User suspended'));
});
exports.unsuspendUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const user = await User_model_1.User.findByIdAndUpdate(id, { isSuspended: false, $unset: { suspendedReason: 1 } }, { new: true });
    if (!user)
        throw new ApiError_1.ApiError(404, 'User not found');
    await ActivityLog_model_1.ActivityLog.create({
        user: req.user._id,
        action: 'admin_user_unsuspended',
        targetType: 'user',
        targetId: user._id,
    });
    res.json(new ApiResponse_1.ApiResponse(200, { user }, 'User unsuspended'));
});
exports.verifyUserManually = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const user = await User_model_1.User.findByIdAndUpdate(id, { 'verification.email': true, 'verification.phone': true }, { new: true });
    if (!user)
        throw new ApiError_1.ApiError(404, 'User not found');
    res.json(new ApiResponse_1.ApiResponse(200, { user }, 'User marked as verified'));
});
exports.deleteUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    await User_model_1.User.findByIdAndUpdate(id, { isActive: false });
    await ActivityLog_model_1.ActivityLog.create({
        user: req.user._id,
        action: 'admin_user_deleted',
        targetType: 'user',
        targetId: id,
    });
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'User deactivated'));
});
exports.getReports = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { page, limit, skip } = (0, pagination_1.getPagination)(req.query);
    const { status } = req.query;
    const query = {};
    if (status)
        query.status = status;
    const [reports, total] = await Promise.all([
        Report_model_1.Report.find(query)
            .populate('reporter', 'profile username email')
            .populate('resolvedBy', 'profile username')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        Report_model_1.Report.countDocuments(query),
    ]);
    res.json(new ApiResponse_1.ApiResponse(200, { reports, meta: (0, pagination_1.buildPaginationMeta)(total, page, limit) }, 'Reports retrieved'));
});
exports.resolveReport = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const { status, resolution } = req.body;
    const report = await Report_model_1.Report.findByIdAndUpdate(id, {
        status,
        resolution,
        resolvedBy: req.user._id,
        resolvedAt: new Date(),
    }, { new: true });
    if (!report)
        throw new ApiError_1.ApiError(404, 'Report not found');
    res.json(new ApiResponse_1.ApiResponse(200, { report }, 'Report updated'));
});
exports.getAnalytics = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
    // Aggregate user growth over past 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    const popularSkills = await Skill_model_1.Skill.find({ isActive: true })
        .sort({ popularity: -1 })
        .limit(6)
        .select('name popularity')
        .lean();
    const exchangeStats = [
        { name: 'Active', count: await Agreement_model_1.Agreement.countDocuments({ status: 'active' }) },
        { name: 'Completed', count: await Agreement_model_1.Agreement.countDocuments({ status: 'completed' }) },
        { name: 'Pending', count: await Agreement_model_1.Agreement.countDocuments({ status: 'pending_acceptance' }) },
        { name: 'Cancelled', count: await Agreement_model_1.Agreement.countDocuments({ status: 'cancelled' }) },
    ];
    res.json(new ApiResponse_1.ApiResponse(200, {
        popularSkills,
        exchangeStats,
    }, 'Analytics retrieved'));
});
//# sourceMappingURL=admin.controller.js.map