type UploadResult = {
    url: string;
    publicId: string;
    duration?: number;
    size?: number;
    format?: string;
};
export declare const uploadService: {
    uploadImage(buffer: Buffer, folder: string): Promise<UploadResult>;
    uploadVideo(buffer: Buffer, folder: string): Promise<UploadResult>;
    uploadFile(buffer: Buffer, filename: string, folder: string): Promise<UploadResult>;
    deleteFile(publicId: string, resourceType?: 'image' | 'video' | 'raw'): Promise<void>;
    generateSignedUrl(publicId: string, expiresInSeconds?: number): string;
};
export {};
//# sourceMappingURL=upload.service.d.ts.map