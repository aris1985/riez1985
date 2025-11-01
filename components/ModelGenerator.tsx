import React from 'react';
import { Gender, Ethnicity, AgeRange } from '../types';
import { GENDERS, ETHNICITIES, AGE_RANGES } from '../constants';
import { ChevronDownIcon } from './Icons';

interface ModelGeneratorProps {
    gender: Gender;
    onGenderChange: (gender: Gender) => void;
    ethnicity: Ethnicity;
    onEthnicityChange: (ethnicity: Ethnicity) => void;
    ageRange: AgeRange;
    onAgeRangeChange: (ageRange: AgeRange) => void;
}

const ModelGenerator: React.FC<ModelGeneratorProps> = ({
    gender,
    onGenderChange,
    ethnicity,
    onEthnicityChange,
    ageRange,
    onAgeRangeChange,
}) => {
    return (
        <div className="space-y-4">
            <div>
                <h3 className="text-md font-medium text-gray-300 mb-2">Gender</h3>
                <div className="grid grid-cols-2 gap-2">
                    {GENDERS.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => onGenderChange(option.value)}
                            className={`px-2 py-3 text-sm font-semibold text-center rounded-lg transition-all duration-200 border-2
                                ${
                                    gender === option.value
                                        ? 'bg-cyan-900/50 border-cyan-500 text-white'
                                        : 'bg-gray-700/60 border-gray-600 text-gray-300 hover:border-gray-500 hover:bg-gray-700'
                                }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>
            
            <div>
                <h3 className="text-md font-medium text-gray-300 mb-2">Ethnicity</h3>
                <div className="relative">
                    <select
                        value={ethnicity}
                        onChange={(e) => onEthnicityChange(e.target.value as Ethnicity)}
                        className="w-full bg-gray-700/60 border border-gray-600 text-white text-md rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 appearance-none"
                        aria-label="Select ethnicity"
                    >
                        {ETHNICITIES.map(option => (
                            <option key={option.value} value={option.value} className="bg-gray-800">
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                        <ChevronDownIcon className="w-5 h-5" />
                    </div>
                </div>
            </div>
            
            <div>
                 <h3 className="text-md font-medium text-gray-300 mb-2">Age Range</h3>
                 <div className="relative">
                    <select
                        value={ageRange}
                        onChange={(e) => onAgeRangeChange(e.target.value as AgeRange)}
                        className="w-full bg-gray-700/60 border border-gray-600 text-white text-md rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 appearance-none"
                        aria-label="Select age range"
                    >
                        {AGE_RANGES.map(option => (
                            <option key={option.value} value={option.value} className="bg-gray-800">
                                {option.label}
                            </option>
                        ))}
                    </select>
                     <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                        <ChevronDownIcon className="w-5 h-5" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModelGenerator;