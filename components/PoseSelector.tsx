import React from 'react';
import { PosePosition } from '../types';

interface PoseSelectorProps {
    selected: PosePosition;
    onChange: (position: PosePosition) => void;
}

const options: { value: PosePosition; label: string }[] = [
    { value: 'standing', label: 'Standing' },
    { value: 'sitting', label: 'Sitting' },
    { value: 'both', label: 'Both' },
];

const PoseSelector: React.FC<PoseSelectorProps> = ({ selected, onChange }) => {
    return (
        <div className="grid grid-cols-3 gap-2">
            {options.map((option) => (
                <button
                    key={option.value}
                    onClick={() => onChange(option.value)}
                    className={`px-2 py-3 text-sm font-semibold text-center rounded-lg transition-all duration-200 border-2
                        ${
                            selected === option.value
                                ? 'bg-cyan-900/50 border-cyan-500 text-white'
                                : 'bg-gray-700/60 border-gray-600 text-gray-300 hover:border-gray-500 hover:bg-gray-700'
                        }`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};

export default PoseSelector;
