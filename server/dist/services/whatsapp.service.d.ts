export declare const whatsappService: {
    generateShareUrl(message: string): string;
    generateSessionMessage(params: {
        partnerName: string;
        sessionTitle: string;
        date: string;
        time: string;
        meetingUrl?: string;
    }): string;
    generateAgreementMessage(params: {
        partnerName: string;
        agreementTitle: string;
        yourSkill: string;
        theirSkill: string;
        sessions: number;
        agreementUrl: string;
    }): string;
};
//# sourceMappingURL=whatsapp.service.d.ts.map