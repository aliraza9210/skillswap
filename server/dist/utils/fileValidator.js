"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateFile = validateFile;
const path_1 = __importDefault(require("path"));
// Explicitly blocked extensions
const BLOCKED_EXTENSIONS = new Set([
    'exe', 'bat', 'cmd', 'scr', 'msi', 'ps1', 'sh', 'bash',
    'js', 'php', 'py', 'rb', 'jar', 'dmg', 'vbs', 'com',
    'app', 'deb', 'rpm', 'run'
]);
// Whitelisted file types per category
const ALLOWED_TYPES = {
    avatar: {
        extensions: new Set(['jpg', 'jpeg', 'png', 'webp', 'gif']),
        mimes: new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']),
    },
    video: {
        extensions: new Set(['mp4', 'webm', 'mov']),
        mimes: new Set(['video/mp4', 'video/webm', 'video/quicktime']),
    },
    resource: {
        extensions: new Set(['pdf', 'doc', 'docx', 'ppt', 'pptx', 'zip', 'jpg', 'jpeg', 'png', 'gif', 'webp']),
        mimes: new Set([
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-powerpoint',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation',
            'application/zip',
            'application/x-zip-compressed',
            'image/jpeg', 'image/png', 'image/gif', 'image/webp',
        ]),
    },
};
function validateFile(filename, mimeType, category) {
    const ext = path_1.default.extname(filename).toLowerCase().replace('.', '');
    // Always block dangerous extensions
    if (BLOCKED_EXTENSIONS.has(ext)) {
        return { valid: false, error: `File type .${ext} is not allowed` };
    }
    // Double extension attack: e.g. "malware.exe.pdf"
    const parts = filename.split('.');
    if (parts.length > 2) {
        for (let i = 0; i < parts.length - 1; i++) {
            if (BLOCKED_EXTENSIONS.has(parts[i].toLowerCase())) {
                return { valid: false, error: 'Suspicious filename detected' };
            }
        }
    }
    const allowed = ALLOWED_TYPES[category];
    if (!allowed.extensions.has(ext)) {
        return { valid: false, error: `Extension .${ext} not allowed for ${category} uploads` };
    }
    // Validate MIME type (don't trust client alone, but use as secondary check)
    if (!allowed.mimes.has(mimeType)) {
        return { valid: false, error: `MIME type ${mimeType} not allowed for ${category} uploads` };
    }
    return { valid: true };
}
//# sourceMappingURL=fileValidator.js.map