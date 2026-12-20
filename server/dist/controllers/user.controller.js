"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.discoverUsers = exports.getUserById = exports.updateAvailability = exports.updateSkills = exports.uploadAvatar = exports.updateMe = exports.getMe = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const User_model_1 = require("../models/User.model");
const Availability_model_1 = require("../models/Availability.model");
const upload_service_1 = require("../services/upload.service");
const fileValidator_1 = require("../utils/fileValidator");
const pagination_1 = require("../utils/pagination");
exports.getMe = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const user = await User_model_1.User.findById(req.user._id)
        .populate('skillsTeach', 'name slug category icon')
        .populate('skillsLearn', 'name slug category icon')
        .lean();
    if (!user)
        throw new ApiError_1.ApiError(404, 'User not found');
    res.json(new ApiResponse_1.ApiResponse(200, { user }, 'Profile retrieved'));
});
exports.updateMe = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const updates = {};
    const { fullName, bio, location, timezone, languages, experience, education, profession, linkedin, github, website, portfolio } = req.body;
    if (fullName !== undefined)
        updates['profile.fullName'] = fullName;
    if (bio !== undefined)
        updates['profile.bio'] = bio;
    if (location !== undefined)
        updates['profile.location'] = location;
    if (timezone !== undefined)
        updates['profile.timezone'] = timezone;
    if (languages !== undefined)
        updates['profile.languages'] = languages;
    if (experience !== undefined)
        updates['profile.experience'] = experience;
    if (education !== undefined)
        updates['profile.education'] = education;
    if (profession !== undefined)
        updates['profile.profession'] = profession;
    if (linkedin !== undefined)
        updates['profile.linkedin'] = linkedin;
    if (github !== undefined)
        updates['profile.github'] = github;
    if (website !== undefined)
        updates['profile.website'] = website;
    if (portfolio !== undefined)
        updates['profile.portfolio'] = portfolio;
    const user = await User_model_1.User.findByIdAndUpdate(req.user._id, { $set: updates }, { new: true, runValidators: true }).populate('skillsTeach', 'name slug').populate('skillsLearn', 'name slug');
    const isComplete = !!(user?.profile?.fullName &&
        user?.profile?.bio &&
        user?.skillsTeach && user.skillsTeach.length > 0 &&
        user?.skillsLearn && user.skillsLearn.length > 0);
    if (user && user.isProfileComplete !== isComplete) {
        user.isProfileComplete = isComplete;
        await user.save();
    }
    res.json(new ApiResponse_1.ApiResponse(200, { user }, 'Profile updated'));
});
exports.uploadAvatar = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.file)
        throw new ApiError_1.ApiError(400, 'No file uploaded');
    const validation = (0, fileValidator_1.validateFile)(req.file.originalname, req.file.mimetype, 'avatar');
    if (!validation.valid)
        throw new ApiError_1.ApiError(400, validation.error);
    const result = await upload_service_1.uploadService.uploadImage(req.file.buffer, 'skillswap/avatars');
    const user = await User_model_1.User.findByIdAndUpdate(req.user._id, { 'profile.avatarUrl': result.url }, { new: true });
    res.json(new ApiResponse_1.ApiResponse(200, { avatarUrl: result.url, user }, 'Avatar uploaded'));
});
exports.updateSkills = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { skillsTeach, skillsLearn } = req.body;
    const user = await User_model_1.User.findByIdAndUpdate(req.user._id, { $set: { skillsTeach, skillsLearn } }, { new: true })
        .populate('skillsTeach', 'name slug category')
        .populate('skillsLearn', 'name slug category');
    const isComplete = !!(user?.profile?.fullName &&
        user?.skillsTeach && user.skillsTeach.length > 0 &&
        user?.skillsLearn && user.skillsLearn.length > 0);
    if (user && user.isProfileComplete !== isComplete) {
        user.isProfileComplete = isComplete;
        await user.save();
    }
    res.json(new ApiResponse_1.ApiResponse(200, { user }, 'Skills updated'));
});
exports.updateAvailability = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { schedule, timezone } = req.body;
    const availability = await Availability_model_1.Availability.findOneAndUpdate({ user: req.user._id }, { schedule, timezone }, { new: true, upsert: true });
    res.json(new ApiResponse_1.ApiResponse(200, { availability }, 'Availability updated'));
});
exports.getUserById = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const user = await User_model_1.User.findById(req.params.id)
        .populate('skillsTeach', 'name slug category icon')
        .populate('skillsLearn', 'name slug category icon')
        .select('-passwordHash -refreshToken -verification.emailToken -verification.emailTokenExpiry -passwordResetToken -passwordResetExpiry')
        .lean();
    if (!user || !user.isActive)
        throw new ApiError_1.ApiError(404, 'User not found');
    res.json(new ApiResponse_1.ApiResponse(200, { user }, 'User profile retrieved'));
});
exports.discoverUsers = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { page, limit, skip } = (0, pagination_1.getPagination)(req.query);
    const { search, experience, minRating, language, verified, skillId, sort } = req.query;
    const query = {
        _id: { $ne: req.user._id },
        isActive: true,
        isSuspended: false,
    };
    if (search) {
        const regex = new RegExp(search, 'i');
        query.$or = [
            { 'profile.fullName': regex },
            { username: regex },
            { 'profile.profession': regex },
        ];
    }
    if (experience)
        query['profile.experience'] = experience;
    if (minRating)
        query['stats.rating'] = { $gte: Number(minRating) };
    if (language)
        query['profile.languages'] = language;
    if (verified === 'true')
        query['verification.email'] = true;
    if (skillId)
        query.$or = [{ skillsTeach: skillId }, { skillsLearn: skillId }];
    let sortOption = {};
    switch (sort) {
        case 'rating':
            sortOption = { 'stats.rating': -1 };
            break;
        case 'exchanges':
            sortOption = { 'stats.completedExchanges': -1 };
            break;
        case 'active':
            sortOption = { lastActive: -1 };
            break;
        case 'newest':
            sortOption = { createdAt: -1 };
            break;
        default: sortOption = { 'stats.rating': -1 };
    }
    const [users, total] = await Promise.all([
        User_model_1.User.find(query)
            .populate('skillsTeach', 'name slug category')
            .populate('skillsLearn', 'name slug category')
            .select('-passwordHash -refreshToken -verification.emailToken -passwordResetToken')
            .sort(sortOption)
            .skip(skip)
            .limit(limit)
            .lean(),
        User_model_1.User.countDocuments(query),
    ]);
    res.json(new ApiResponse_1.ApiResponse(200, {
        users,
        meta: (0, pagination_1.buildPaginationMeta)(total, page, limit),
    }, 'Users retrieved'));
});
//# sourceMappingURL=user.controller.js.map