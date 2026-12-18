import React from 'react'

const CheckBox = ({
    label,
    name,
    checked,
    onChange,
    required = false,
}) => {
    return (
        <div className="mb-5">
            <label
                htmlFor={name}
                className="inline-flex items-center gap-3 cursor-pointer"
            >
                <span className="relative flex h-6 w-11 shrink-0 items-center">
                    <input
                        type="checkbox"
                        name={name}
                        id={name}
                        checked={checked}
                        onChange={onChange}
                        required={required}
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                    />

                    <span className="absolute inset-0 rounded-full bg-[#CBD5E1] transition-colors duration-300 peer-checked:bg-[#00A6A6] peer-focus-visible:ring-4 peer-focus-visible:ring-[#00A6A6]/15"></span>

                    <span className="absolute left-[3px] top-[3px] z-0 h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform duration-300 peer-checked:translate-x-5"></span>
                </span>

                {label && (
                    <span className="text-[13px] font-semibold text-[#263445]">
                        {label}
                    </span>
                )}
            </label>
        </div>
    )
}

export default CheckBox