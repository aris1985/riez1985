import React from 'react';
import { ThemeOption } from '../types';
import { ChevronDownIcon } from './Icons';

interface ThemeSelectorProps {
    options: ThemeOption[];
    selected: ThemeOption;
    onChange: (option: ThemeOption) => void;
    manualTheme: string;
    onManualThemeChange: (value: string) => void;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ options, selected, onChange, manualTheme, onManualThemeChange }) => {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedOption = options.find(option => option.value === event.target.value);
        if (selectedOption) {
            onChange(selectedOption);
        }
    };

    return (
        <div>
            <div className="relative">
                <select
                    value={selected.value}
                    onChange={handleChange}
                    className="w-full bg-gray-700/60 border border-gray-600 text-white text-md rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 appearance-none"
                    aria-label="Select theme"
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
            {selected.value === 'Manual' && (
                <div className="mt-3">
                    <textarea
                        value={manualTheme}
                        onChange={(e) => onManualThemeChange(e.target.value)}
                        placeholder="e.g., 'a futuristic neon-lit city street at night'"
                        className="w-full bg-gray-700/60 border border-gray-600 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 h-24 resize-none transition-all duration-300"
                        aria-label="Manual theme description"
                    />
                    <p className="text-xs text-gray-500 mt-1">Describe a background. If empty, the original (or a studio) background will be used.</p>
                </div>
            )}
        </div>
    );
};

export default ThemeSelector;