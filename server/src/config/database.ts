import mongoose from 'mongoose';
import { config } from './environment';
import { logger } from '../utils/logger';

export const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => logger.info('MongoDB connected successfully'));
    mongoose.connection.on('error', (err) => logger.error(`MongoDB connection error: ${err}`));
    mongoose.connection.on('disconnected', () => logger.warn('MongoDB disconnected'));

    await mongoose.connect(config.MONGODB_URI);
  } catch (error) {
    logger.error('Failed to connect to MongoDB', error);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  await mongoose.disconnect();
};
