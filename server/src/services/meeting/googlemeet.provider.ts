import { config } from '../../config/environment';
import { MeetingOptions, MeetingProvider, MeetingResult } from './types';
import { ApiError } from '../../utils/ApiError';

// Google Meet does not have a direct meeting creation API without Google Calendar
// This provider uses Google Calendar API to create an event with Meet link
// Falls back gracefully when credentials are not configured
export class GoogleMeetProvider implements MeetingProvider {
  isConfigured(): boolean {
    return !!(config.GOOGLE_CLIENT_ID && config.GOOGLE_CLIENT_SECRET);
  }

  async createMeeting(options: MeetingOptions): Promise<MeetingResult> {
    if (!this.isConfigured()) {
      throw new ApiError(503, 'Google Meet integration is not configured');
    }

    // Full Google Calendar OAuth implementation would go here
    // For now, throw to trigger fallback to manual entry
    throw new ApiError(
      503,
      'Google Meet creation via API requires user OAuth. Please provide a manual meeting URL.'
    );
  }
}
