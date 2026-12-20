import { MeetingOptions, MeetingProvider, MeetingResult } from './types';
export declare class GoogleMeetProvider implements MeetingProvider {
    isConfigured(): boolean;
    createMeeting(options: MeetingOptions): Promise<MeetingResult>;
}
//# sourceMappingURL=googlemeet.provider.d.ts.map