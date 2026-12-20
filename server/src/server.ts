import http from 'http';
import app from './app';
import { config } from './config/environment';
import { connectDB } from './config/database';
import { initSocket } from './socket/socket';
import { logger } from './utils/logger';

const server = http.createServer(app);

// Initialize Socket.IO with the HTTP server
export const io = initSocket(server);

const startServer = async () => {
  try {
    await connectDB();
    logger.info('Connected to MongoDB database');

    server.listen(config.PORT, () => {
      logger.info(`🚀 SkillSwap Server running on port ${config.PORT} [${config.NODE_ENV}]`);
      logger.info(`📡 Socket.IO server initialized`);
      logger.info(`🔗 Client URL: ${config.CLIENT_URL}`);
    });
  } catch (err) {
    logger.error('Failed to start server:', err);
    process.exit(1);
  }
};

// Graceful shutdown handling
const gracefulShutdown = () => {
  logger.info('Received kill signal, shutting down gracefully...');
  server.close(() => {
    logger.info('Closed out remaining connections');
    process.exit(0);
  });

  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

startServer();
