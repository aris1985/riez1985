import React from 'react';
import { ProductType } from '../types';
import { PRODUCT_TYPE_OPTIONS } from '../constants';

interface ProductTypeSelectorProps {
    selected: ProductType;
    onChange: (type: ProductType) => void;
}

const ProductTypeSelector: React.FC<ProductTypeSelectorProps> = ({ selected, onChange }) => {
    return (
        <div className="grid grid-cols-2 gap-2">
            {PRODUCT_TYPE_OPTIONS.map((option) => (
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

export default ProductTypeSelector;
