"use strict";
// WhatsApp sharing service
// Uses official wa.me sharing URL — no API credentials required
// WhatsApp Business API architecture is prepared but env-gated
Object.defineProperty(exports, "__esModule", { value: true });
exports.whatsappService = void 0;
exports.whatsappService = {
    generateShareUrl(message) {
        return `https://wa.me/?text=${encodeURIComponent(message)}`;
    },
    generateSessionMessage(params) {
        const { partnerName, sessionTitle, date, time, meetingUrl } = params;
        let message = `Hi ${partnerName}! 👋\n\nOur SkillSwap session is confirmed:\n📚 ${sessionTitle}\n📅 ${date} at ${time}`;
        if (meetingUrl) {
            message += `\n🔗 Join here: ${meetingUrl}`;
        }
        message += `\n\nSee you there! — via SkillSwap`;
        return message;
    },
    generateAgreementMessage(params) {
        const { partnerName, agreementTitle, yourSkill, theirSkill, sessions, agreementUrl } = params;
        return (`Hi ${partnerName}! 🤝\n\n` +
            `Our SkillSwap agreement "${agreementTitle}" is ready!\n\n` +
            `📖 I'll teach: ${yourSkill}\n` +
            `🎓 You'll teach: ${theirSkill}\n` +
            `📅 Sessions: ${sessions}\n\n` +
            `View agreement: ${agreementUrl}\n\n` +
            `— via SkillSwap`);
    },
};
//# sourceMappingURL=whatsapp.service.js.map