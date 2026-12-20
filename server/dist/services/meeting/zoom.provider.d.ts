import { MeetingOptions, MeetingProvider, MeetingResult } from './types';
export declare class ZoomProvider implements MeetingProvider {
    isConfigured(): boolean;
    private getAppAccessToken;
    createMeeting(options: MeetingOptions): Promise<MeetingResult>;
    deleteMeeting(meetingId: string): Promise<void>;
}
//# sourceMappingURL=zoom.provider.d.ts.map