import React from 'react';

const SecButton = ({
    label = "Button",
    onClick,
    type = "button",
    disabled = false,
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`rounded-lg border border-[#8D153A] px-7 py-3 text-sm font-bold transition-all duration-300 ${
                disabled
                    ? 'cursor-not-allowed border-gray-400 text-gray-400'
                    : 'text-[#8D153A] hover:bg-[#F8F1F2]'
            }`}
        >
            {label}
        </button>
    );
};

export default SecButton;