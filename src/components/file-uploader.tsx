'use client';
import {useCallback, useState} from 'react';
import {useDropzone} from 'react-dropzone';
import {Label} from '@/components/ui/label';
import {cn} from '@/lib/utils';
import {UploadCloud, FileImage, X} from 'lucide-react';
import {Button} from './ui/button';

type FileUploaderProps = {
  onFileChange: (file: File | null) => void;
  file: File | null;
  isDisabled?: boolean;
};

export function FileUploader({onFileChange, file, isDisabled}: FileUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles && acceptedFiles.length > 0) {
        onFileChange(acceptedFiles[0]);
      }
    },
    [onFileChange]
  );

  const {getRootProps, getInputProps, isDragActive} = useDropzone({
    onDrop,
    accept: {'image/jpeg': [], 'image/png': [], 'image/webp': []},
    multiple: false,
    disabled: isDisabled,
  });

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileChange(null);
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="file-upload">2. Upload Your Image</Label>
      <div
        {...getRootProps()}
        className={cn(
          'relative flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 text-center transition-colors',
          isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50',
          isDisabled && 'cursor-not-allowed opacity-50'
        )}
      >
        <input id="file-upload" {...getInputProps()} />
        {file ? (
          <div className="flex flex-col items-center gap-2">
            <FileImage className="h-12 w-12 text-primary" />
            <p className="font-semibold">{file.name}</p>
            <p className="text-sm text-muted-foreground">
              ({(file.size / 1024).toFixed(2)} KB)
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-2 h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
              onClick={handleRemoveFile}
              aria-label="Remove file"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <UploadCloud className="h-12 w-12 text-muted-foreground" />
            <p className="font-semibold">
              {isDragActive ? 'Drop the file here!' : 'Drag & drop a file here, or click to select'}
            </p>
            <p className="text-sm text-muted-foreground">Supports: JPG, PNG, WEBP</p>
          </div>
        )}
      </div>
    </div>
  );
}

// For react-dropzone.
declare module 'react' {
    interface DOMAttributes<T> {
        onDrop?: DragEventHandler<T>;
        onDragOver?: DragEventHandler<T>;
        onDragLeave?: DragEventHandler<T>;
    }
}
