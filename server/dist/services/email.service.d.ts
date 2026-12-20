export declare const emailService: {
    sendWelcome(user: {
        email: string;
        profile: {
            fullName: string;
        };
    }): Promise<void>;
    sendEmailVerification(user: {
        email: string;
        profile: {
            fullName: string;
        };
    }, token: string): Promise<void>;
    sendPasswordReset(user: {
        email: string;
        profile: {
            fullName: string;
        };
    }, token: string): Promise<void>;
    sendProposalReceived(receiver: {
        email: string;
        profile: {
            fullName: string;
        };
    }, sender: {
        profile: {
            fullName: string;
        };
    }, skillOffered: string, skillRequested: string, proposalId: string): Promise<void>;
    sendProposalAccepted(sender: {
        email: string;
        profile: {
            fullName: string;
        };
    }, receiver: {
        profile: {
            fullName: string;
        };
    }): Promise<void>;
    sendSessionReminder(user: {
        email: string;
        profile: {
            fullName: string;
        };
    }, sessionTitle: string, sessionDate: string, meetingUrl?: string): Promise<void>;
    sendAgreementCompleted(user: {
        email: string;
        profile: {
            fullName: string;
        };
    }, agreementTitle: string): Promise<void>;
};
//# sourceMappingURL=email.service.d.ts.map