import React from 'react';
import { DownloadIcon } from './Icons';

interface DownloadButtonProps {
    imageUrl: string;
    outputFilename: string;
    isSmall?: boolean;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({ imageUrl, outputFilename, isSmall = false }) => {
    const handleDownload = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent triggering other events on the parent
        // Download Image
        const imageLink = document.createElement('a');
        imageLink.href = imageUrl;
        imageLink.download = outputFilename;
        document.body.appendChild(imageLink);
        imageLink.click();
        document.body.removeChild(imageLink);
    };
    
    const baseClasses = "inline-flex items-center justify-center font-bold rounded-lg transition-all duration-300 ease-in-out bg-gradient-to-r text-white shadow-lg transform";
    const largeClasses = "text-lg py-3 px-8 from-green-500 to-teal-600 hover:from-green-400 hover:to-teal-500 hover:shadow-green-500/50 hover:-translate-y-1";
    const smallClasses = "rounded-full p-2 from-green-600 to-teal-700 hover:from-green-500 hover:to-teal-600";


    return (
        <button
            onClick={handleDownload}
            className={`${baseClasses} ${isSmall ? smallClasses : largeClasses}`}
            aria-label={isSmall ? 'Download' : undefined}
        >
            <DownloadIcon className={`w-5 h-5 ${isSmall ? '' : 'mr-3'}`} />
            {!isSmall && 'Download Result'}
        </button>
    );
};

export default DownloadButton;
