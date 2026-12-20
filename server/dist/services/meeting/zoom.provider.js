"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoomProvider = void 0;
const axios_1 = __importDefault(require("axios"));
const environment_1 = require("../../config/environment");
const ApiError_1 = require("../../utils/ApiError");
const logger_1 = require("../../utils/logger");
class ZoomProvider {
    isConfigured() {
        return !!(environment_1.config.ZOOM_CLIENT_ID && environment_1.config.ZOOM_CLIENT_SECRET);
    }
    async getAppAccessToken() {
        // Zoom Server-to-Server OAuth (account-level)
        const credentials = Buffer.from(`${environment_1.config.ZOOM_CLIENT_ID}:${environment_1.config.ZOOM_CLIENT_SECRET}`).toString('base64');
        const res = await axios_1.default.post('https://zoom.us/oauth/token?grant_type=account_credentials&account_id=me', null, { headers: { Authorization: `Basic ${credentials}` } });
        return res.data.access_token;
    }
    async createMeeting(options) {
        if (!this.isConfigured()) {
            throw new ApiError_1.ApiError(503, 'Zoom integration is not configured');
        }
        try {
            const token = await this.getAppAccessToken();
            const res = await axios_1.default.post('https://api.zoom.us/v2/users/me/meetings', {
                topic: options.title,
                type: 2, // Scheduled
                start_time: options.startTime.toISOString(),
                duration: options.duration,
                agenda: options.agenda,
                settings: {
                    host_video: true,
                    participant_video: true,
                    join_before_host: false,
                    waiting_room: true,
                },
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });
            return {
                provider: 'zoom',
                meetingUrl: res.data.join_url,
                meetingId: String(res.data.id),
                password: res.data.password,
                createdViaApi: true,
            };
        }
        catch (err) {
            logger_1.logger.error('Zoom meeting creation failed:', err?.response?.data || err.message);
            // NEVER return fake success — throw so caller can fallback to manual
            throw new ApiError_1.ApiError(502, 'Failed to create Zoom meeting. Please provide a manual meeting URL.');
        }
    }
    async deleteMeeting(meetingId) {
        if (!this.isConfigured())
            return;
        try {
            const token = await this.getAppAccessToken();
            await axios_1.default.delete(`https://api.zoom.us/v2/meetings/${meetingId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
        }
        catch (err) {
            logger_1.logger.error('Failed to delete Zoom meeting:', err);
        }
    }
}
exports.ZoomProvider = ZoomProvider;
//# sourceMappingURL=zoom.provider.js.map