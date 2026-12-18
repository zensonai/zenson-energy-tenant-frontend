import React from 'react';

const DateInput = ({ label, name, value, onChange, required = false, minDate, maxDate }) => {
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
                type="date"
                min={minDate}
                max={maxDate}
                name={name}
                id={name}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full h-12 px-4 rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] text-[14px] font-medium text-[#263445] outline-none transition-all duration-200 hover:border-[#A5B8C8] hover:bg-white focus:border-[#00A6A6] focus:bg-white focus:ring-[3px] focus:ring-[#00A6A6]/10 shadow-none [color-scheme:light] [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60"
            />
        </div>
    );
};

export default DateInput;