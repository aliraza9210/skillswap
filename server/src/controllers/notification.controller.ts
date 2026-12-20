import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { notificationService } from '../services/notification.service';

export const getNotifications = asyncHandler(async (req: Request, res: Response) => {
  const result = await notificationService.getForUser(req.user!._id, req.query);
  res.json(new ApiResponse(200, result, 'Notifications retrieved'));
});

export const markRead = asyncHandler(async (req: Request, res: Response) => {
  const notificationId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const notification = await notificationService.markRead(notificationId, req.user!._id);
  res.json(new ApiResponse(200, { notification }, 'Notification marked as read'));
});

export const markAllRead = asyncHandler(async (req: Request, res: Response) => {
  await notificationService.markAllRead(req.user!._id);
  res.json(new ApiResponse(200, {}, 'All notifications marked as read'));
});
