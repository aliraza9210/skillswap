"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.disconnectDB = exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const environment_1 = require("./environment");
const logger_1 = require("../utils/logger");
const connectDB = async () => {
    try {
        mongoose_1.default.connection.on('connected', () => logger_1.logger.info('MongoDB connected successfully'));
        mongoose_1.default.connection.on('error', (err) => logger_1.logger.error(`MongoDB connection error: ${err}`));
        mongoose_1.default.connection.on('disconnected', () => logger_1.logger.warn('MongoDB disconnected'));
        await mongoose_1.default.connect(environment_1.config.MONGODB_URI);
    }
    catch (error) {
        logger_1.logger.error('Failed to connect to MongoDB', error);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
const disconnectDB = async () => {
    await mongoose_1.default.disconnect();
};
exports.disconnectDB = disconnectDB;
//# sourceMappingURL=database.js.map