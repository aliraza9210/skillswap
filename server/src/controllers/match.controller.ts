import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { getMatchesForUser, getMatchScore } from '../services/matching.service';
import { getPagination } from '../utils/pagination';

export const getMatches = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = getPagination(req.query);
  const filters = {
    experience: req.query.experience as string,
    minRating: req.query.minRating as string,
    language: req.query.language as string,
    verified: req.query.verified === 'true',
  };

  const { results, total } = await getMatchesForUser(req.user!._id, page, limit, filters);

  res.json(
    new ApiResponse(200, {
      matches: results,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    }, 'Matches retrieved')
  );
});

export const getMatchWithUser = asyncHandler(async (req: Request, res: Response) => {
  const userId = Array.isArray(req.params.userId) ? req.params.userId[0] : req.params.userId;
  const match = await getMatchScore(req.user!._id, userId);
  if (!match) throw new ApiError(404, 'No match data available for this user');
  res.json(new ApiResponse(200, { match }, 'Match score retrieved'));
});
