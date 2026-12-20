import nodemailer from 'nodemailer';
import { config } from '../config/environment';
import { logger } from '../utils/logger';

let transporter: nodemailer.Transporter | null = null;

const getTransporter = () => {
  if (transporter) return transporter;
  if (!config.SMTP_HOST || !config.SMTP_USER || !config.SMTP_PASSWORD) {
    logger.warn('Email service not configured — SMTP credentials missing');
    return null;
  }
  transporter = nodemailer.createTransport({
    host: config.SMTP_HOST,
    port: config.SMTP_PORT || 587,
    secure: (config.SMTP_PORT || 587) === 465,
    auth: { user: config.SMTP_USER, pass: config.SMTP_PASSWORD },
  });
  return transporter;
};

const sendEmail = async (to: string, subject: string, html: string) => {
  const t = getTransporter();
  if (!t) return; // gracefully skip if not configured

  try {
    await t.sendMail({
      from: config.SMTP_FROM || 'SkillSwap <noreply@skillswap.com>',
      to,
      subject,
      html,
    });
    logger.info(`Email sent to ${to}: ${subject}`);
  } catch (err) {
    logger.error(`Failed to send email to ${to}:`, err);
    // Don't throw — email failures should not break the request
  }
};

const brandedTemplate = (content: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <style>
    body { font-family: 'Inter', Arial, sans-serif; background: #f8fafc; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 32px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.5px; }
    .header p { color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px; }
    .body { padding: 40px; color: #0f172a; line-height: 1.6; }
    .body h2 { font-size: 22px; font-weight: 700; margin: 0 0 16px; }
    .body p { font-size: 15px; color: #475569; margin: 0 0 16px; }
    .btn { display: inline-block; background: #4f46e5; color: white !important; text-decoration: none; padding: 14px 28px; border-radius: 12px; font-weight: 600; font-size: 15px; margin: 8px 0; }
    .footer { background: #f8fafc; padding: 24px; text-align: center; font-size: 12px; color: #94a3b8; }
    .divider { border: none; border-top: 1px solid #e2e8f0; margin: 24px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>⇄ SkillSwap</h1>
      <p>Share What You Know. Learn What You Don't.</p>
    </div>
    <div class="body">${content}</div>
    <div class="footer">
      <p>© ${new Date().getFullYear()} SkillSwap. All rights reserved.</p>
      <p>You're receiving this because you have an account on SkillSwap.</p>
    </div>
  </div>
</body>
</html>
`;

export const emailService = {
  async sendWelcome(user: { email: string; profile: { fullName: string } }) {
    await sendEmail(
      user.email,
      'Welcome to SkillSwap! 🎉',
      brandedTemplate(`
        <h2>Welcome, ${user.profile.fullName}!</h2>
        <p>You've joined SkillSwap — the platform where people exchange knowledge without traditional course fees.</p>
        <p>Here's how to get started:</p>
        <ul>
          <li>✅ Complete your profile</li>
          <li>📚 Add skills you can teach</li>
          <li>🎯 Add skills you want to learn</li>
          <li>🔍 Discover your skill matches</li>
        </ul>
        <a href="${config.CLIENT_URL}/dashboard" class="btn">Go to Dashboard</a>
      `)
    );
  },

  async sendEmailVerification(
    user: { email: string; profile: { fullName: string } },
    token: string
  ) {
    const verifyUrl = `${config.CLIENT_URL}/verify-email/${token}`;
    await sendEmail(
      user.email,
      'Verify your SkillSwap email',
      brandedTemplate(`
        <h2>Verify your email</h2>
        <p>Hi ${user.profile.fullName}, please verify your email to unlock all SkillSwap features.</p>
        <a href="${verifyUrl}" class="btn">Verify Email</a>
        <hr class="divider"/>
        <p style="font-size:13px; color:#94a3b8;">This link expires in 24 hours. If you didn't create an account, ignore this email.</p>
      `)
    );
  },

  async sendPasswordReset(
    user: { email: string; profile: { fullName: string } },
    token: string
  ) {
    const resetUrl = `${config.CLIENT_URL}/reset-password?token=${token}`;
    await sendEmail(
      user.email,
      'Reset your SkillSwap password',
      brandedTemplate(`
        <h2>Password Reset Request</h2>
        <p>Hi ${user.profile.fullName}, someone requested a password reset for your account.</p>
        <a href="${resetUrl}" class="btn">Reset Password</a>
        <hr class="divider"/>
        <p style="font-size:13px; color:#94a3b8;">This link expires in 1 hour. If you didn't request a reset, ignore this email and your password remains unchanged.</p>
      `)
    );
  },

  async sendProposalReceived(
    receiver: { email: string; profile: { fullName: string } },
    sender: { profile: { fullName: string } },
    skillOffered: string,
    skillRequested: string,
    proposalId: string
  ) {
    await sendEmail(
      receiver.email,
      `New Skill Exchange Proposal from ${sender.profile.fullName}`,
      brandedTemplate(`
        <h2>You have a new skill exchange proposal!</h2>
        <p>${sender.profile.fullName} wants to exchange skills with you:</p>
        <p>
          <strong>They offer:</strong> ${skillOffered}<br/>
          <strong>They want:</strong> ${skillRequested}
        </p>
        <a href="${config.CLIENT_URL}/proposals" class="btn">View Proposal</a>
      `)
    );
  },

  async sendProposalAccepted(
    sender: { email: string; profile: { fullName: string } },
    receiver: { profile: { fullName: string } }
  ) {
    await sendEmail(
      sender.email,
      `${receiver.profile.fullName} accepted your skill exchange proposal!`,
      brandedTemplate(`
        <h2>Your proposal was accepted! 🎉</h2>
        <p>${receiver.profile.fullName} accepted your skill exchange proposal.</p>
        <p>You can now create a formal Skill Exchange Agreement and start learning!</p>
        <a href="${config.CLIENT_URL}/proposals" class="btn">View Proposals</a>
      `)
    );
  },

  async sendSessionReminder(
    user: { email: string; profile: { fullName: string } },
    sessionTitle: string,
    sessionDate: string,
    meetingUrl?: string
  ) {
    await sendEmail(
      user.email,
      `Reminder: ${sessionTitle} — starting soon`,
      brandedTemplate(`
        <h2>Session Reminder ⏰</h2>
        <p>Hi ${user.profile.fullName}, your session "<strong>${sessionTitle}</strong>" is coming up on ${sessionDate}.</p>
        ${meetingUrl ? `<a href="${meetingUrl}" class="btn">Join Session</a>` : ''}
        <a href="${config.CLIENT_URL}/sessions" class="btn" style="background:#64748b">View Sessions</a>
      `)
    );
  },

  async sendAgreementCompleted(
    user: { email: string; profile: { fullName: string } },
    agreementTitle: string
  ) {
    await sendEmail(
      user.email,
      `Skill Exchange Completed: ${agreementTitle}`,
      brandedTemplate(`
        <h2>Congratulations! Exchange Complete 🎓</h2>
        <p>Hi ${user.profile.fullName}, your skill exchange "<strong>${agreementTitle}</strong>" has been marked as complete!</p>
        <p>Don't forget to leave a review for your exchange partner.</p>
        <a href="${config.CLIENT_URL}/agreements" class="btn">View Exchange</a>
      `)
    );
  },
};
