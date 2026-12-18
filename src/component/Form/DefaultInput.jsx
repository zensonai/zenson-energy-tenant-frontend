import React from 'react';

const DefaultInput = ({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder,
    required = false,
}) => {
    return (
        <div className="mb-5">
            {label && (
                <label
                    htmlFor={name}
                    className="block text-[13px] font-semibold mb-2.5 text-[#101D2C]"
                >
                    {label}
                </label>
            )}
            <input
                type={type}
                name={name}
                id={name}
                value={value}
                onChange={onChange}
                required={required}
                placeholder={placeholder}
                className="w-full h-12 px-4 rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] text-[14px] font-medium text-[#263445] placeholder:text-[#8493A3] placeholder:text-[13px] outline-none transition-all duration-200 hover:border-[#A5B8C8] hover:bg-white focus:border-[#00A6A6] focus:bg-white focus:ring-[3px] focus:ring-[#00A6A6]/10 shadow-none"
            />
        </div>
    );
};

export default DefaultInput;