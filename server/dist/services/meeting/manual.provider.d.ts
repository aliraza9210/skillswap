import { MeetingOptions, MeetingProvider, MeetingResult } from './types';
export declare class ManualMeetingProvider implements MeetingProvider {
    isConfigured(): boolean;
    createMeeting(options: MeetingOptions): Promise<MeetingResult>;
}
//# sourceMappingURL=manual.provider.d.ts.map