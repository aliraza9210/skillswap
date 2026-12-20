"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.io = void 0;
const http_1 = __importDefault(require("http"));
const app_1 = __importDefault(require("./app"));
const environment_1 = require("./config/environment");
const database_1 = require("./config/database");
const socket_1 = require("./socket/socket");
const logger_1 = require("./utils/logger");
const server = http_1.default.createServer(app_1.default);
// Initialize Socket.IO with the HTTP server
exports.io = (0, socket_1.initSocket)(server);
const startServer = async () => {
    try {
        await (0, database_1.connectDB)();
        logger_1.logger.info('Connected to MongoDB database');
        server.listen(environment_1.config.PORT, () => {
            logger_1.logger.info(`🚀 SkillSwap Server running on port ${environment_1.config.PORT} [${environment_1.config.NODE_ENV}]`);
            logger_1.logger.info(`📡 Socket.IO server initialized`);
            logger_1.logger.info(`🔗 Client URL: ${environment_1.config.CLIENT_URL}`);
        });
    }
    catch (err) {
        logger_1.logger.error('Failed to start server:', err);
        process.exit(1);
    }
};
// Graceful shutdown handling
const gracefulShutdown = () => {
    logger_1.logger.info('Received kill signal, shutting down gracefully...');
    server.close(() => {
        logger_1.logger.info('Closed out remaining connections');
        process.exit(0);
    });
    setTimeout(() => {
        logger_1.logger.error('Could not close connections in time, forcefully shutting down');
        process.exit(1);
    }, 10000);
};
process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);
startServer();
//# sourceMappingURL=server.js.map