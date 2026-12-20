import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { Report } from '../models/Report.model';

export const createReport = asyncHandler(async (req: Request, res: Response) => {
  const { targetType, targetId, reason, description } = req.body;

  const report = await Report.create({
    reporter: req.user!._id,
    targetType,
    targetId,
    reason,
    description,
  });

  res.status(201).json(new ApiResponse(201, { report }, 'Report submitted for review'));
});
