export interface MeetingOptions {
    title: string;
    startTime: Date;
    duration: number;
    hostUserId: string;
    agenda?: string;
}
export interface MeetingResult {
    provider: 'zoom' | 'google_meet' | 'manual';
    meetingUrl: string;
    meetingId?: string;
    password?: string;
    createdViaApi: boolean;
}
export interface MeetingProvider {
    isConfigured(): boolean;
    createMeeting(options: MeetingOptions): Promise<MeetingResult>;
    deleteMeeting?(meetingId: string, hostToken: string): Promise<void>;
}
//# sourceMappingURL=types.d.ts.map