import React from 'react';

export type ModelSource = 'upload' | 'generate';

interface ModelSourceToggleProps {
    selected: ModelSource;
    onChange: (source: ModelSource) => void;
}

const ModelSourceToggle: React.FC<ModelSourceToggleProps> = ({ selected, onChange }) => {
    return (
        <div className="flex bg-gray-700/60 rounded-lg p-1 border border-gray-600 mb-4">
            <button
                onClick={() => onChange('upload')}
                className={`w-1/2 rounded-md py-2 text-sm font-medium transition-colors ${
                    selected === 'upload' ? 'bg-cyan-600 text-white shadow' : 'text-gray-300 hover:bg-gray-700'
                }`}
            >
                Upload Model
            </button>
            <button
                onClick={() => onChange('generate')}
                className={`w-1/2 rounded-md py-2 text-sm font-medium transition-colors ${
                    selected === 'generate' ? 'bg-cyan-600 text-white shadow' : 'text-gray-300 hover:bg-gray-700'
                }`}
            >
                Generate Model
            </button>
        </div>
    );
};

export default ModelSourceToggle;
