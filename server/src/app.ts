import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { sanitizeInput } from './middlewares/sanitize.middleware';
import compression from 'compression';
import { config } from './config/environment';
import { errorHandler } from './middlewares/error.middleware';
import { apiLimiter } from './middlewares/rateLimit.middleware';

// Route imports
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import skillRoutes from './routes/skill.routes';
import matchRoutes from './routes/match.routes';
import proposalRoutes from './routes/proposal.routes';
import agreementRoutes from './routes/agreement.routes';
import sessionRoutes from './routes/session.routes';
import lectureRoutes from './routes/lecture.routes';
import resourceRoutes from './routes/resource.routes';
import lessonRoutes from './routes/lesson.routes';
import messageRoutes from './routes/message.routes';
import notificationRoutes from './routes/notification.routes';
import reviewRoutes from './routes/review.routes';
import reportRoutes from './routes/report.routes';
import meetingRoutes from './routes/meeting.routes';
import adminRoutes from './routes/admin.routes';

const app = express();

// Security & utility middlewares
app.use(helmet());
app.use(
  cors({
    origin: config.CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));
app.use(cookieParser());
app.use(sanitizeInput);
app.use(compression());

// General API rate limiter
app.use('/api', apiLimiter);

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'SkillSwap API',
    timestamp: new Date().toISOString(),
  });
});

// API Routes mounting
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/proposals', proposalRoutes);
app.use('/api/agreements', agreementRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/lectures', lectureRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/admin', adminRoutes);

// 404 handler
app.use('/*splat', (_req, res) => {
  res.status(404).json({
    success: false,
    message: 'API route not found',
  });
});

// Centralized error handler
app.use(errorHandler);

export default app;
