// WhatsApp sharing service
// Uses official wa.me sharing URL — no API credentials required
// WhatsApp Business API architecture is prepared but env-gated

export const whatsappService = {
  generateShareUrl(message: string): string {
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  },

  generateSessionMessage(params: {
    partnerName: string;
    sessionTitle: string;
    date: string;
    time: string;
    meetingUrl?: string;
  }): string {
    const { partnerName, sessionTitle, date, time, meetingUrl } = params;
    let message = `Hi ${partnerName}! 👋\n\nOur SkillSwap session is confirmed:\n📚 ${sessionTitle}\n📅 ${date} at ${time}`;
    if (meetingUrl) {
      message += `\n🔗 Join here: ${meetingUrl}`;
    }
    message += `\n\nSee you there! — via SkillSwap`;
    return message;
  },

  generateAgreementMessage(params: {
    partnerName: string;
    agreementTitle: string;
    yourSkill: string;
    theirSkill: string;
    sessions: number;
    agreementUrl: string;
  }): string {
    const { partnerName, agreementTitle, yourSkill, theirSkill, sessions, agreementUrl } = params;
    return (
      `Hi ${partnerName}! 🤝\n\n` +
      `Our SkillSwap agreement "${agreementTitle}" is ready!\n\n` +
      `📖 I'll teach: ${yourSkill}\n` +
      `🎓 You'll teach: ${theirSkill}\n` +
      `📅 Sessions: ${sessions}\n\n` +
      `View agreement: ${agreementUrl}\n\n` +
      `— via SkillSwap`
    );
  },
};
