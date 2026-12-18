import React from 'react';

const Dropdown = ({ label, name, value, onChange, required = false, options = [] }) => {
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
            <select
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full h-12 px-4 rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] text-[14px] font-medium text-[#263445] outline-none transition-all duration-200 hover:border-[#A5B8C8] hover:bg-white focus:border-[#00A6A6] focus:bg-white focus:ring-[3px] focus:ring-[#00A6A6]/10 shadow-none cursor-pointer appearance-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%238493A3' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='m19 9-7 7-7-7'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 16px center',
                    backgroundSize: '16px',
                    paddingRight: '42px'
                }}
            >
                <option value="">Select an option</option>
                {options.map((opt, idx) => (
                    <option key={idx} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Dropdown;