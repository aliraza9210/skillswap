import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Lecture } from '../models/Lecture.model';
import { Agreement } from '../models/Agreement.model';
import { uploadService } from '../services/upload.service';
import { validateFile } from '../utils/fileValidator';
import { notificationService } from '../services/notification.service';

const isAgreementParticipant = (agreement: any, userId: string) =>
  agreement.participants.some((p: any) => String(p.user?._id || p.user) === userId);

export const uploadLecture = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) throw new ApiError(400, 'No video file uploaded');

  const validation = validateFile(req.file.originalname, req.file.mimetype, 'video');
  if (!validation.valid) throw new ApiError(400, validation.error!);

  const { agreementId, lessonId, sessionId, title, description, visibility } = req.body;

  const agreement = await Agreement.findById(agreementId);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isAgreementParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');

  const result = await uploadService.uploadVideo(req.file.buffer, `skillswap/lectures/${agreementId}`);

  const lecture = await Lecture.create({
    lesson: lessonId || undefined,
    session: sessionId || undefined,
    agreement: agreementId as any,
    uploader: req.user!._id as any,
    title,
    description,
    videoUrl: result.url,
    cloudinaryId: result.publicId,
    duration: result.duration,
    size: result.size,
    format: result.format,
    visibility: visibility || 'participants',
  });

  const otherParticipant = agreement.participants.find(
    (p) => String(p.user) !== req.user!._id
  );
  if (otherParticipant) {
    notificationService.create(
      String(otherParticipant.user),
      'lecture_uploaded',
      'New Lecture Uploaded',
      `A new lecture "${title}" has been uploaded to your exchange`,
      { lectureId: (lecture as any)._id, agreementId },
      `/agreements/${agreementId}`
    ).catch(() => {});
  }

  res.status(201).json(new ApiResponse(201, { lecture }, 'Lecture uploaded'));
});

export const getLectures = asyncHandler(async (req: Request, res: Response) => {
  const { agreementId } = req.query;
  if (!agreementId) throw new ApiError(400, 'agreementId is required');

  const agreement = await Agreement.findById(agreementId as string);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isAgreementParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');

  const lectures = await Lecture.find({ agreement: agreementId as any })
    .populate('uploader', 'profile username')
    .sort({ createdAt: -1 })
    .lean();

  res.json(new ApiResponse(200, { lectures }, 'Lectures retrieved'));
});

export const getLecture = asyncHandler(async (req: Request, res: Response) => {
  const lecture = await Lecture.findById(req.params.id)
    .populate('uploader', 'profile username')
    .populate('agreement');

  if (!lecture) throw new ApiError(404, 'Lecture not found');

  const agreement = await Agreement.findById(lecture.agreement);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isAgreementParticipant(agreement, req.user!._id)) {
    throw new ApiError(403, 'You do not have access to this lecture');
  }

  const signedUrl = lecture.cloudinaryId
    ? uploadService.generateSignedUrl(lecture.cloudinaryId, 4 * 60 * 60)
    : lecture.videoUrl;

  const userProgress = lecture.progress.find((p) => String(p.user) === req.user!._id);

  res.json(
    new ApiResponse(200, {
      lecture: {
        ...lecture.toObject(),
        videoUrl: signedUrl,
        userProgress: userProgress || { watchedPercent: 0, lastPosition: 0, completed: false },
      },
    }, 'Lecture retrieved')
  );
});

export const updateProgress = asyncHandler(async (req: Request, res: Response) => {
  const { watchedPercent, lastPosition, completed } = req.body;
  const lectureId = req.params.id;
  const userId = req.user!._id;

  const lecture = await Lecture.findById(lectureId);
  if (!lecture) throw new ApiError(404, 'Lecture not found');

  const agreement = await Agreement.findById(lecture.agreement);
  if (!agreement || !isAgreementParticipant(agreement, userId)) {
    throw new ApiError(403, 'Access denied');
  }

  const existingIdx = lecture.progress.findIndex((p) => String(p.user) === userId);
  if (existingIdx >= 0) {
    lecture.progress[existingIdx].watchedPercent = watchedPercent ?? lecture.progress[existingIdx].watchedPercent;
    lecture.progress[existingIdx].lastPosition = lastPosition ?? lecture.progress[existingIdx].lastPosition;
    lecture.progress[existingIdx].completed = completed ?? lecture.progress[existingIdx].completed;
    lecture.progress[existingIdx].lastWatched = new Date();
  } else {
    lecture.progress.push({
      user: userId as any,
      watchedPercent: watchedPercent || 0,
      lastPosition: lastPosition || 0,
      completed: completed || false,
      lastWatched: new Date(),
    });
  }

  await lecture.save();

  res.json(new ApiResponse(200, { progress: lecture.progress.find((p) => String(p.user) === userId) }, 'Progress updated'));
});

export const deleteLecture = asyncHandler(async (req: Request, res: Response) => {
  const lecture = await Lecture.findById(req.params.id);
  if (!lecture) throw new ApiError(404, 'Lecture not found');
  if (String(lecture.uploader) !== req.user!._id) throw new ApiError(403, 'Only uploader can delete');

  if (lecture.cloudinaryId) {
    await uploadService.deleteFile(lecture.cloudinaryId, 'video');
  }

  await lecture.deleteOne();
  res.json(new ApiResponse(200, {}, 'Lecture deleted'));
});
