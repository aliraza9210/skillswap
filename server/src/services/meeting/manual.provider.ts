import { MeetingOptions, MeetingProvider, MeetingResult } from './types';

// Manual meeting provider — always available, never creates via API
export class ManualMeetingProvider implements MeetingProvider {
  isConfigured(): boolean {
    return true; // Always available
  }

  async createMeeting(options: MeetingOptions): Promise<MeetingResult> {
    // Returns a placeholder — user must supply their own link
    return {
      provider: 'manual',
      meetingUrl: '',
      createdViaApi: false,
    };
  }
}
