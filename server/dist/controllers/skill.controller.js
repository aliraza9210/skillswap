"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSkill = exports.updateSkill = exports.createSkill = exports.searchSkills = exports.getSkills = exports.updateCategory = exports.createCategory = exports.getCategories = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Skill_model_1 = require("../models/Skill.model");
const Category_model_1 = require("../models/Category.model");
// ── CATEGORIES ──────────────────────────────────────────
exports.getCategories = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
    const categories = await Category_model_1.Category.find({ isActive: true }).sort({ order: 1 }).lean();
    res.json(new ApiResponse_1.ApiResponse(200, { categories }, 'Categories retrieved'));
});
exports.createCategory = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { name, description, icon, order } = req.body;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const category = await Category_model_1.Category.create({ name, slug, description, icon, order });
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { category }, 'Category created'));
});
exports.updateCategory = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const category = await Category_model_1.Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category)
        throw new ApiError_1.ApiError(404, 'Category not found');
    res.json(new ApiResponse_1.ApiResponse(200, { category }, 'Category updated'));
});
// ── SKILLS ───────────────────────────────────────────────
exports.getSkills = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { categoryId, search, active = 'true' } = req.query;
    const query = {};
    if (active === 'true')
        query.isActive = true;
    if (categoryId)
        query.category = categoryId;
    if (search)
        query.name = new RegExp(search, 'i');
    const skills = await Skill_model_1.Skill.find(query)
        .populate('category', 'name slug')
        .sort({ popularity: -1, name: 1 })
        .lean();
    res.json(new ApiResponse_1.ApiResponse(200, { skills }, 'Skills retrieved'));
});
exports.searchSkills = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { q } = req.query;
    if (!q)
        return res.json(new ApiResponse_1.ApiResponse(200, { skills: [] }, 'No query'));
    const skills = await Skill_model_1.Skill.find({
        isActive: true,
        name: { $regex: q, $options: 'i' },
    })
        .populate('category', 'name slug')
        .limit(10)
        .lean();
    res.json(new ApiResponse_1.ApiResponse(200, { skills }, 'Skills found'));
});
exports.createSkill = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { name, categoryId, description, icon } = req.body;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const existing = await Skill_model_1.Skill.findOne({ slug });
    if (existing)
        throw new ApiError_1.ApiError(409, 'Skill with this name already exists');
    const skill = await Skill_model_1.Skill.create({ name, slug, category: categoryId, description, icon });
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { skill }, 'Skill created'));
});
exports.updateSkill = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const skill = await Skill_model_1.Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!skill)
        throw new ApiError_1.ApiError(404, 'Skill not found');
    res.json(new ApiResponse_1.ApiResponse(200, { skill }, 'Skill updated'));
});
exports.deleteSkill = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    // Soft delete
    await Skill_model_1.Skill.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'Skill deactivated'));
});
//# sourceMappingURL=skill.controller.js.map