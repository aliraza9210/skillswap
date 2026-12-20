import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Lesson } from '../models/Lesson.model';
import { Agreement } from '../models/Agreement.model';

const isAgreementParticipant = (agreement: any, userId: string) =>
  agreement.participants.some((p: any) => String(p.user?._id || p.user) === userId);

export const createLesson = asyncHandler(async (req: Request, res: Response) => {
  const { agreementId, skillId, title, description, lessonNumber, content } = req.body;

  const agreement = await Agreement.findById(agreementId);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isAgreementParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');

  const lesson = await Lesson.create({
    agreement: agreementId as any,
    skill: skillId || undefined,
    creator: req.user!._id as any,
    title,
    description,
    lessonNumber: lessonNumber || 1,
    content: content || [],
    isPublished: true,
  });

  res.status(201).json(new ApiResponse(201, { lesson }, 'Lesson created'));
});

export const getLessons = asyncHandler(async (req: Request, res: Response) => {
  const { agreementId } = req.query;
  if (!agreementId) throw new ApiError(400, 'agreementId is required');

  const agreement = await Agreement.findById(agreementId as string);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isAgreementParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');

  const lessons = await Lesson.find({ agreement: agreementId as any })
    .populate('creator', 'profile username')
    .sort({ lessonNumber: 1 })
    .lean();

  res.json(new ApiResponse(200, { lessons }, 'Lessons retrieved'));
});

export const updateLesson = asyncHandler(async (req: Request, res: Response) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) throw new ApiError(404, 'Lesson not found');
  if (String(lesson.creator) !== req.user!._id) throw new ApiError(403, 'Only creator can update');

  const updated = await Lesson.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(new ApiResponse(200, { lesson: updated }, 'Lesson updated'));
});

export const deleteLesson = asyncHandler(async (req: Request, res: Response) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) throw new ApiError(404, 'Lesson not found');
  if (String(lesson.creator) !== req.user!._id) throw new ApiError(403, 'Only creator can delete');

  await lesson.deleteOne();
  res.json(new ApiResponse(200, {}, 'Lesson deleted'));
});
