"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const zod_1 = require("zod");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const envSchema = zod_1.z.object({
    NODE_ENV: zod_1.z.enum(['development', 'production', 'test']).default('development'),
    PORT: zod_1.z.coerce.number().default(5000),
    MONGODB_URI: zod_1.z.string().default('mongodb://localhost:27017/skillswap'),
    JWT_SECRET: zod_1.z.string().min(16).default('skillswap-super-secret-jwt-key-min-32-chars-long!'),
    JWT_REFRESH_SECRET: zod_1.z.string().min(16).default('skillswap-super-secret-refresh-jwt-key-min-32-chars!'),
    CLIENT_URL: zod_1.z.string().default('http://localhost:5173'),
    CLOUDINARY_CLOUD_NAME: zod_1.z.string().optional(),
    CLOUDINARY_API_KEY: zod_1.z.string().optional(),
    CLOUDINARY_API_SECRET: zod_1.z.string().optional(),
    SMTP_HOST: zod_1.z.string().optional(),
    SMTP_PORT: zod_1.z.coerce.number().optional(),
    SMTP_USER: zod_1.z.string().optional(),
    SMTP_PASSWORD: zod_1.z.string().optional(),
    SMTP_FROM: zod_1.z.string().optional(),
    ZOOM_CLIENT_ID: zod_1.z.string().optional(),
    ZOOM_CLIENT_SECRET: zod_1.z.string().optional(),
    ZOOM_REDIRECT_URI: zod_1.z.string().optional(),
    GOOGLE_CLIENT_ID: zod_1.z.string().optional(),
    GOOGLE_CLIENT_SECRET: zod_1.z.string().optional(),
});
const _env = envSchema.safeParse(process.env);
if (!_env.success) {
    console.error('❌ Invalid environment variables:', _env.error.format());
    process.exit(1);
}
exports.config = _env.data;
//# sourceMappingURL=environment.js.map