import React, { useCallback, useState, useEffect } from 'react';
import { UploadIcon, XIcon } from './Icons';

interface FileUploadProps {
    onImageUpload: (file: File | null) => void;
    file: File | null;
}

const FileUpload: React.FC<FileUploadProps> = ({ onImageUpload, file }) => {
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        let objectUrl: string | null = null;
        if (file) {
            objectUrl = URL.createObjectURL(file);
            setPreviewUrl(objectUrl);
        } else {
            setPreviewUrl(null);
        }

        return () => {
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
            }
        };
    }, [file]);

    const handleFileChange = (files: FileList | null) => {
        if (files && files.length > 0) {
            const newFile = files[0];
            if (newFile.type.startsWith('image/')) {
                onImageUpload(newFile);
            } else {
                alert('Please select a valid image file (JPG, PNG).');
                onImageUpload(null);
            }
        } else {
             onImageUpload(null);
        }
    };

    const handleRemoveImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onImageUpload(null);
    };

    const onDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const onDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const onDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const onDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        handleFileChange(e.dataTransfer.files);
    }, [onImageUpload]);

    const labelStyle: React.CSSProperties = previewUrl ? {
        backgroundImage: `url(${previewUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    } : {};

    const isModelUploader = (labelStyle: object) => {
        return Object.keys(labelStyle).length > 0
    }

    return (
        <div className="relative">
            <label
                onDragEnter={onDragEnter}
                onDragLeave={onDragLeave}
                onDragOver={onDragOver}
                onDrop={onDrop}
                style={labelStyle}
                className={`flex justify-center items-center w-full ${isModelUploader ? 'h-48' : 'h-32'} px-4 transition border-2 ${isDragging ? 'border-cyan-400' : 'border-gray-600'} border-dashed rounded-lg appearance-none cursor-pointer hover:border-cyan-500 focus:outline-none bg-gray-900/50`}
            >
                {!previewUrl && (
                     <span className="flex items-center space-x-2">
                        <UploadIcon className="w-6 h-6 text-gray-400" />
                        <span className="font-medium text-gray-400">
                            Drop file or <span className="text-cyan-400 underline">browse</span>
                        </span>
                    </span>
                )}
                <input
                    type="file"
                    name="file_upload"
                    className="hidden"
                    accept="image/jpeg, image/png"
                    onChange={(e) => handleFileChange(e.target.files)}
                    onClick={(e) => { (e.target as HTMLInputElement).value = ''; }}
                />
            </label>
            {previewUrl && (
                <button 
                    onClick={handleRemoveImage}
                    className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1.5 hover:bg-black/80 transition-colors"
                    aria-label="Remove image"
                >
                    <XIcon className="w-4 h-4" />
                </button>
            )}
             <p className="text-xs text-gray-500 mt-2">JPG, PNG. Recommended > 1MP resolution.</p>
        </div>
    );
};

export default FileUpload;
