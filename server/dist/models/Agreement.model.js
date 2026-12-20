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
exports.Agreement = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const agreementSchema = new mongoose_1.Schema({
    proposal: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Proposal' },
    participants: [{
            user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User' },
            skillToTeach: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Skill' },
            skillToLearn: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Skill' },
            totalSessions: Number,
            completedSessions: { type: Number, default: 0 },
            role: { type: String, enum: ['initiator', 'responder'] },
        }],
    title: { type: String, required: true },
    terms: String,
    durationDays: Number,
    meetingProvider: { type: String, enum: ['zoom', 'google_meet', 'manual'], default: 'manual' },
    status: { type: String, enum: ['pending_acceptance', 'active', 'completed', 'cancelled', 'disputed'], default: 'pending_acceptance', index: true },
    acceptedBy: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'User' }],
    startDate: Date,
    endDate: Date,
    completedAt: Date,
    activityLog: [{ action: String, user: mongoose_1.Schema.Types.ObjectId, timestamp: Date, metadata: mongoose_1.Schema.Types.Mixed }],
}, { timestamps: true });
agreementSchema.index({ 'participants.user': 1, status: 1 });
exports.Agreement = mongoose_1.default.model('Agreement', agreementSchema);
//# sourceMappingURL=Agreement.model.js.map