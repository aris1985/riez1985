
import React from 'react';
import { AngleOption } from '../types';
import { ChevronDownIcon } from './Icons';

interface AngleSelectorProps {
    options: AngleOption[];
    selected: AngleOption;
    onChange: (option: AngleOption) => void;
}

const AngleSelector: React.FC<AngleSelectorProps> = ({ options, selected, onChange }) => {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedOption = options.find(option => option.value === event.target.value);
        if (selectedOption) {
            onChange(selectedOption);
        }
    };

    return (
        <div className="relative">
            <select
                value={selected.value}
                onChange={handleChange}
                className="w-full bg-gray-700/60 border border-gray-600 text-white text-md rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 appearance-none"
            >
                {options.map(option => (
                    <option key={option.value} value={option.value} className="bg-gray-800">
                        {option.label}
                    </option>
                ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                <ChevronDownIcon className="w-5 h-5" />
            </div>
        </div>
    );
};

export default AngleSelector;
