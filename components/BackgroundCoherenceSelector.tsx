
import React from 'react';
import { BackgroundOption } from '../types';

interface BackgroundCoherenceSelectorProps {
    options: BackgroundOption[];
    selected: BackgroundOption;
    onChange: (option: BackgroundOption) => void;
}

const BackgroundCoherenceSelector: React.FC<BackgroundCoherenceSelectorProps> = ({ options, selected, onChange }) => {
    return (
        <fieldset className="space-y-4">
            {options.map((option) => (
                <div
                    key={option.value}
                    onClick={() => onChange(option)}
                    className={`relative flex items-start p-4 rounded-lg cursor-pointer transition-all duration-200 border-2 ${
                        selected.value === option.value
                            ? 'bg-cyan-900/30 border-cyan-500'
                            : 'bg-gray-700/60 border-gray-600 hover:border-gray-500'
                    }`}
                >
                    <div className="flex items-center h-5">
                        <input
                            id={option.value}
                            aria-describedby={`${option.value}-description`}
                            name="background-coherence"
                            type="radio"
                            checked={selected.value === option.value}
                            onChange={() => onChange(option)}
                            className="focus:ring-cyan-500 h-4 w-4 text-cyan-600 border-gray-500 bg-gray-800"
                        />
                    </div>
                    <div className="ml-3 text-sm">
                        <label htmlFor={option.value} className="font-medium text-gray-200">
                            {option.label}
                        </label>
                        <p id={`${option.value}-description`} className="text-gray-400">
                            {option.description}
                        </p>
                    </div>
                </div>
            ))}
        </fieldset>
    );
};

export default BackgroundCoherenceSelector;
