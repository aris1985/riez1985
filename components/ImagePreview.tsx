
import React from 'react';
import Spinner from './Spinner';
import { ImageIcon } from './Icons';

interface ImagePreviewProps {
    title: string;
    imageUrl: string | null;
    isLoading?: boolean;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ title, imageUrl, isLoading = false }) => {
    return (
        <div className="bg-gray-800/50 rounded-2xl p-4 shadow-xl border border-gray-700 backdrop-blur-sm h-full flex flex-col">
            <h3 className="text-xl font-bold text-center mb-4 text-cyan-400">{title}</h3>
            <div className="flex-grow flex items-center justify-center bg-gray-900/50 rounded-lg aspect-square overflow-hidden">
                {isLoading ? (
                    <div className="flex flex-col items-center text-gray-400">
                        <Spinner className="w-12 h-12" />
                        <p className="mt-4 text-lg">Generating new perspective...</p>
                        <p className="mt-2 text-sm text-gray-500">This may take a moment.</p>
                    </div>
                ) : imageUrl ? (
                    <img src={imageUrl} alt={title} className="object-contain w-full h-full" />
                ) : (
                    <div className="flex flex-col items-center text-gray-500">
                        <ImageIcon className="w-16 h-16" />
                        <p className="mt-2">{title} image will appear here</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImagePreview;
