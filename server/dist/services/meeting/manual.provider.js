"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualMeetingProvider = void 0;
// Manual meeting provider — always available, never creates via API
class ManualMeetingProvider {
    isConfigured() {
        return true; // Always available
    }
    async createMeeting(options) {
        // Returns a placeholder — user must supply their own link
        return {
            provider: 'manual',
            meetingUrl: '',
            createdViaApi: false,
        };
    }
}
exports.ManualMeetingProvider = ManualMeetingProvider;
//# sourceMappingURL=manual.provider.js.map