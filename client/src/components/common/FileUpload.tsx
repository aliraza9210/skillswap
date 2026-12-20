import React, { useRef, useState } from 'react';
import { UploadCloud, File, CheckCircle2, AlertCircle } from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';
import clsx from 'clsx';

export interface FileUploadProps {
  accept?: string;
  maxSizeMB?: number;
  onFileSelect: (file: File) => void;
  isUploading?: boolean;
  uploadProgress?: number;
  label?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  accept = '*/*',
  maxSizeMB = 50,
  onFileSelect,
  isUploading = false,
  uploadProgress = 0,
  label = 'Upload file',
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setError(null);
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File size exceeds the ${maxSizeMB}MB limit`);
      return;
    }
    setSelectedFile(file);
    onFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full space-y-2">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !isUploading && fileInputRef.current?.click()}
        className={clsx(
          'border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-center cursor-pointer transition-all',
          dragOver
            ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-950/20'
            : 'border-slate-300 dark:border-slate-700 hover:border-primary-500 bg-slate-50/50 dark:bg-slate-900/50',
          isUploading && 'pointer-events-none opacity-80'
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />

        <div className="p-3 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
          <UploadCloud className="w-6 h-6" />
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {selectedFile ? selectedFile.name : label}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            Drag & drop or browse from device (Max {maxSizeMB}MB)
          </p>
        </div>

        {isUploading && (
          <div className="w-full max-w-xs space-y-1 mt-2">
            <ProgressBar value={uploadProgress} color="primary" size="sm" showLabel />
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-rose-500 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
