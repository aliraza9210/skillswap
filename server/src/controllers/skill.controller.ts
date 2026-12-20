import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Skill } from '../models/Skill.model';
import { Category } from '../models/Category.model';

// ── CATEGORIES ──────────────────────────────────────────

export const getCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = await Category.find({ isActive: true }).sort({ order: 1 }).lean();
  res.json(new ApiResponse(200, { categories }, 'Categories retrieved'));
});

export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const { name, description, icon, order } = req.body;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const category = await Category.create({ name, slug, description, icon, order });
  res.status(201).json(new ApiResponse(201, { category }, 'Category created'));
});

export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!category) throw new ApiError(404, 'Category not found');
  res.json(new ApiResponse(200, { category }, 'Category updated'));
});

// ── SKILLS ───────────────────────────────────────────────

export const getSkills = asyncHandler(async (req: Request, res: Response) => {
  const { categoryId, search, active = 'true' } = req.query;
  const query: Record<string, any> = {};
  if (active === 'true') query.isActive = true;
  if (categoryId) query.category = categoryId;
  if (search) query.name = new RegExp(search as string, 'i');

  const skills = await Skill.find(query)
    .populate('category', 'name slug')
    .sort({ popularity: -1, name: 1 })
    .lean();

  res.json(new ApiResponse(200, { skills }, 'Skills retrieved'));
});

export const searchSkills = asyncHandler(async (req: Request, res: Response) => {
  const { q } = req.query;
  if (!q) return res.json(new ApiResponse(200, { skills: [] }, 'No query'));

  const skills = await Skill.find({
    isActive: true,
    name: { $regex: q as string, $options: 'i' },
  })
    .populate('category', 'name slug')
    .limit(10)
    .lean();

  res.json(new ApiResponse(200, { skills }, 'Skills found'));
});

export const createSkill = asyncHandler(async (req: Request, res: Response) => {
  const { name, categoryId, description, icon } = req.body;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const existing = await Skill.findOne({ slug });
  if (existing) throw new ApiError(409, 'Skill with this name already exists');

  const skill = await Skill.create({ name, slug, category: categoryId, description, icon });
  res.status(201).json(new ApiResponse(201, { skill }, 'Skill created'));
});

export const updateSkill = asyncHandler(async (req: Request, res: Response) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!skill) throw new ApiError(404, 'Skill not found');
  res.json(new ApiResponse(200, { skill }, 'Skill updated'));
});

export const deleteSkill = asyncHandler(async (req: Request, res: Response) => {
  // Soft delete
  await Skill.findByIdAndUpdate(req.params.id, { isActive: false });
  res.json(new ApiResponse(200, {}, 'Skill deactivated'));
});
