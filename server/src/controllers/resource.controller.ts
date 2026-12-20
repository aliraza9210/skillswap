import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Resource } from '../models/Resource.model';
import { Agreement } from '../models/Agreement.model';
import { uploadService } from '../services/upload.service';
import { validateFile } from '../utils/fileValidator';
import { notificationService } from '../services/notification.service';

const isAgreementParticipant = (agreement: any, userId: string) =>
  agreement.participants.some((p: any) => String(p.user?._id || p.user) === userId);

export const uploadResource = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) throw new ApiError(400, 'No file uploaded');

  const validation = validateFile(req.file.originalname, req.file.mimetype, 'resource');
  if (!validation.valid) throw new ApiError(400, validation.error!);

  const { agreementId, title, description, skillId } = req.body;

  const agreement = await Agreement.findById(agreementId);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isAgreementParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');

  const result = await uploadService.uploadFile(
    req.file.buffer,
    req.file.originalname,
    `skillswap/resources/${agreementId}`
  );

  const resource = await Resource.create({
    agreement: agreementId as any,
    uploader: req.user!._id as any,
    title,
    description,
    fileUrl: result.url,
    cloudinaryId: result.publicId,
    fileType: req.file.originalname.split('.').pop()?.toLowerCase(),
    fileName: req.file.originalname,
    fileSize: req.file.size,
    mimeType: req.file.mimetype,
    skill: skillId || undefined,
  });

  const otherParticipant = agreement.participants.find((p) => String(p.user) !== req.user!._id);
  if (otherParticipant) {
    notificationService.create(
      String(otherParticipant.user),
      'resource_uploaded',
      'New Learning Resource',
      `A new resource "${title}" was shared in your exchange`,
      { resourceId: (resource as any)._id, agreementId },
      `/agreements/${agreementId}`
    ).catch(() => {});
  }

  res.status(201).json(new ApiResponse(201, { resource }, 'Resource uploaded'));
});

export const getResources = asyncHandler(async (req: Request, res: Response) => {
  const { agreementId } = req.query;
  if (!agreementId) throw new ApiError(400, 'agreementId is required');

  const agreement = await Agreement.findById(agreementId as string);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isAgreementParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');

  const resources = await Resource.find({ agreement: agreementId as any })
    .populate('uploader', 'profile username')
    .sort({ createdAt: -1 })
    .lean();

  res.json(new ApiResponse(200, { resources }, 'Resources retrieved'));
});

export const deleteResource = asyncHandler(async (req: Request, res: Response) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) throw new ApiError(404, 'Resource not found');
  if (String(resource.uploader) !== req.user!._id) throw new ApiError(403, 'Only uploader can delete');

  if (resource.cloudinaryId) {
    await uploadService.deleteFile(resource.cloudinaryId, 'raw');
  }

  await resource.deleteOne();
  res.json(new ApiResponse(200, {}, 'Resource deleted'));
});
