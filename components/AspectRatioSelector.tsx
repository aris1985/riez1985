import React from 'react';
import { AspectRatioOption } from '../types';

interface AspectRatioSelectorProps {
    options: AspectRatioOption[];
    selected: AspectRatioOption;
    onChange: (option: AspectRatioOption) => void;
}

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ options, selected, onChange }) => {
    return (
        <div className="grid grid-cols-5 gap-2">
            {options.map((option) => (
                <button
                    key={option.value}
                    onClick={() => onChange(option)}
                    className={`px-2 py-3 text-sm font-semibold text-center rounded-lg transition-all duration-200 border-2
                        ${
                            selected.value === option.value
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

export default AspectRatioSelector;
