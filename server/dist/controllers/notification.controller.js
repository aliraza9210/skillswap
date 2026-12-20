"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.markAllRead = exports.markRead = exports.getNotifications = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const notification_service_1 = require("../services/notification.service");
exports.getNotifications = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const result = await notification_service_1.notificationService.getForUser(req.user._id, req.query);
    res.json(new ApiResponse_1.ApiResponse(200, result, 'Notifications retrieved'));
});
exports.markRead = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const notificationId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const notification = await notification_service_1.notificationService.markRead(notificationId, req.user._id);
    res.json(new ApiResponse_1.ApiResponse(200, { notification }, 'Notification marked as read'));
});
exports.markAllRead = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    await notification_service_1.notificationService.markAllRead(req.user._id);
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'All notifications marked as read'));
});
//# sourceMappingURL=notification.controller.js.map