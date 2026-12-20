"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleMeetProvider = void 0;
const environment_1 = require("../../config/environment");
const ApiError_1 = require("../../utils/ApiError");
// Google Meet does not have a direct meeting creation API without Google Calendar
// This provider uses Google Calendar API to create an event with Meet link
// Falls back gracefully when credentials are not configured
class GoogleMeetProvider {
    isConfigured() {
        return !!(environment_1.config.GOOGLE_CLIENT_ID && environment_1.config.GOOGLE_CLIENT_SECRET);
    }
    async createMeeting(options) {
        if (!this.isConfigured()) {
            throw new ApiError_1.ApiError(503, 'Google Meet integration is not configured');
        }
        // Full Google Calendar OAuth implementation would go here
        // For now, throw to trigger fallback to manual entry
        throw new ApiError_1.ApiError(503, 'Google Meet creation via API requires user OAuth. Please provide a manual meeting URL.');
    }
}
exports.GoogleMeetProvider = GoogleMeetProvider;
//# sourceMappingURL=googlemeet.provider.js.map