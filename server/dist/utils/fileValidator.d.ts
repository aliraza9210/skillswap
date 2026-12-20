declare const ALLOWED_TYPES: {
    readonly avatar: {
        readonly extensions: Set<string>;
        readonly mimes: Set<string>;
    };
    readonly video: {
        readonly extensions: Set<string>;
        readonly mimes: Set<string>;
    };
    readonly resource: {
        readonly extensions: Set<string>;
        readonly mimes: Set<string>;
    };
};
type FileCategory = keyof typeof ALLOWED_TYPES;
export declare function validateFile(filename: string, mimeType: string, category: FileCategory): {
    valid: boolean;
    error?: string;
};
export {};
//# sourceMappingURL=fileValidator.d.ts.map