"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_mongo_sanitize_1 = __importDefault(require("express-mongo-sanitize"));
const compression_1 = __importDefault(require("compression"));
const environment_1 = require("./config/environment");
const error_middleware_1 = require("./middlewares/error.middleware");
const rateLimit_middleware_1 = require("./middlewares/rateLimit.middleware");
// Route imports
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const skill_routes_1 = __importDefault(require("./routes/skill.routes"));
const match_routes_1 = __importDefault(require("./routes/match.routes"));
const proposal_routes_1 = __importDefault(require("./routes/proposal.routes"));
const agreement_routes_1 = __importDefault(require("./routes/agreement.routes"));
const session_routes_1 = __importDefault(require("./routes/session.routes"));
const lecture_routes_1 = __importDefault(require("./routes/lecture.routes"));
const resource_routes_1 = __importDefault(require("./routes/resource.routes"));
const lesson_routes_1 = __importDefault(require("./routes/lesson.routes"));
const message_routes_1 = __importDefault(require("./routes/message.routes"));
const notification_routes_1 = __importDefault(require("./routes/notification.routes"));
const review_routes_1 = __importDefault(require("./routes/review.routes"));
const report_routes_1 = __importDefault(require("./routes/report.routes"));
const meeting_routes_1 = __importDefault(require("./routes/meeting.routes"));
const admin_routes_1 = __importDefault(require("./routes/admin.routes"));
const app = (0, express_1.default)();
// Security & utility middlewares
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: environment_1.config.CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express_1.default.json({ limit: '15mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '15mb' }));
app.use((0, cookie_parser_1.default)());
app.use((0, express_mongo_sanitize_1.default)());
app.use((0, compression_1.default)());
// General API rate limiter
app.use('/api', rateLimit_middleware_1.apiLimiter);
// Health check endpoint
app.get('/health', (_req, res) => {
    res.status(200).json({
        status: 'ok',
        service: 'SkillSwap API',
        timestamp: new Date().toISOString(),
    });
});
// API Routes mounting
app.use('/api/auth', auth_routes_1.default);
app.use('/api/users', user_routes_1.default);
app.use('/api/skills', skill_routes_1.default);
app.use('/api/matches', match_routes_1.default);
app.use('/api/proposals', proposal_routes_1.default);
app.use('/api/agreements', agreement_routes_1.default);
app.use('/api/sessions', session_routes_1.default);
app.use('/api/lectures', lecture_routes_1.default);
app.use('/api/resources', resource_routes_1.default);
app.use('/api/lessons', lesson_routes_1.default);
app.use('/api/messages', message_routes_1.default);
app.use('/api/notifications', notification_routes_1.default);
app.use('/api/reviews', review_routes_1.default);
app.use('/api/reports', report_routes_1.default);
app.use('/api/meetings', meeting_routes_1.default);
app.use('/api/admin', admin_routes_1.default);
// 404 handler
app.use('*', (_req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found',
    });
});
// Centralized error handler
app.use(error_middleware_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map