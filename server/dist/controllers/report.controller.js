"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReport = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const Report_model_1 = require("../models/Report.model");
exports.createReport = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { targetType, targetId, reason, description } = req.body;
    const report = await Report_model_1.Report.create({
        reporter: req.user._id,
        targetType,
        targetId,
        reason,
        description,
    });
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { report }, 'Report submitted for review'));
});
//# sourceMappingURL=report.controller.js.map