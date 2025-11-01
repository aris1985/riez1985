import React, { useEffect } from 'react';
import { XIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface ImagePreviewModalProps {
    imageUrl: string;
    onClose: () => void;
    onNext: () => void;
    onPrevious: () => void;
    hasNext: boolean;
    hasPrevious: boolean;
}

const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({ imageUrl, onClose, onNext, onPrevious, hasNext, hasPrevious }) => {
    
    // Handle Escape and Arrow key presses
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            } else if (event.key === 'ArrowRight' && hasNext) {
                onNext();
            } else if (event.key === 'ArrowLeft' && hasPrevious) {
                onPrevious();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose, onNext, onPrevious, hasNext, hasPrevious]);


    return (
        <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in group"
            onClick={onClose} // Close on backdrop click
            role="dialog"
            aria-modal="true"
        >
             {/* Previous Button */}
            {hasPrevious && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onPrevious();
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/40 rounded-full text-white transition-all hover:bg-black/60 opacity-0 group-hover:opacity-100 focus:opacity-100"
                    aria-label="Previous image"
                >
                    <ChevronLeftIcon className="w-8 h-8" />
                </button>
            )}

            {/* Image Container */}
            <div 
                className="relative h-[90vh] aspect-[9/16] rounded-xl overflow-hidden shadow-2xl"
                onClick={e => e.stopPropagation()} // Prevent modal from closing when clicking inside
            >
                <img 
                    src={imageUrl} 
                    alt="Enlarged result" 
                    className="w-full h-full object-cover"
                />
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 p-2 text-white bg-black/50 rounded-full hover:bg-black/70 transition-colors"
                    aria-label="Close preview"
                >
                    <XIcon className="w-6 h-6" />
                </button>
            </div>

             {/* Next Button */}
            {hasNext && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onNext();
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/40 rounded-full text-white transition-all hover:bg-black/60 opacity-0 group-hover:opacity-100 focus:opacity-100"
                    aria-label="Next image"
                >
                    <ChevronRightIcon className="w-8 h-8" />
                </button>
            )}

            {/* Add keyframes for fade-in animation */}
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default ImagePreviewModal;