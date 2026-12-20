"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMatchWithUser = exports.getMatches = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const matching_service_1 = require("../services/matching.service");
const pagination_1 = require("../utils/pagination");
exports.getMatches = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { page, limit } = (0, pagination_1.getPagination)(req.query);
    const filters = {
        experience: req.query.experience,
        minRating: req.query.minRating,
        language: req.query.language,
        verified: req.query.verified === 'true',
    };
    const { results, total } = await (0, matching_service_1.getMatchesForUser)(req.user._id, page, limit, filters);
    res.json(new ApiResponse_1.ApiResponse(200, {
        matches: results,
        meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    }, 'Matches retrieved'));
});
exports.getMatchWithUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const userId = Array.isArray(req.params.userId) ? req.params.userId[0] : req.params.userId;
    const match = await (0, matching_service_1.getMatchScore)(req.user._id, userId);
    if (!match)
        throw new ApiError_1.ApiError(404, 'No match data available for this user');
    res.json(new ApiResponse_1.ApiResponse(200, { match }, 'Match score retrieved'));
});
//# sourceMappingURL=match.controller.js.map