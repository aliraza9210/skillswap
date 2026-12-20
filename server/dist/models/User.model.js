"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const userSchema = new mongoose_1.Schema({
    email: { type: String, unique: true, index: true, lowercase: true, required: true },
    username: { type: String, unique: true, index: true, lowercase: true, required: true },
    passwordHash: { type: String, select: false, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    profile: {
        fullName: String,
        bio: String,
        location: String,
        timezone: { type: String, default: 'UTC' },
        languages: [String],
        experience: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'expert'] },
        education: String,
        profession: String,
        avatarUrl: String,
        linkedin: String,
        github: String,
        website: String,
        portfolio: [String],
    },
    skillsTeach: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'Skill' }],
    skillsLearn: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'Skill' }],
    stats: {
        rating: { type: Number, default: 0 },
        totalReviews: { type: Number, default: 0 },
        completedExchanges: { type: Number, default: 0 },
        teachingSessions: { type: Number, default: 0 },
        learningSessions: { type: Number, default: 0 },
        responseRate: { type: Number, default: 0 },
    },
    verification: {
        email: { type: Boolean, default: false },
        emailToken: { type: String, select: false },
        emailTokenExpiry: { type: Date, select: false },
        phone: { type: Boolean, default: false },
    },
    passwordResetToken: { type: String, select: false },
    passwordResetExpiry: { type: Date, select: false },
    refreshToken: { type: String, select: false },
    isActive: { type: Boolean, default: true },
    isSuspended: { type: Boolean, default: false },
    suspendedReason: String,
    isProfileComplete: { type: Boolean, default: false },
    lastActive: Date,
}, { timestamps: true });
userSchema.index({ skillsTeach: 1, skillsLearn: 1 });
exports.User = mongoose_1.default.model('User', userSchema);
//# sourceMappingURL=User.model.js.map