import React from 'react'

const DefaultButton = ({
    label = "Click the Button",
    onClick,
    type = "button",
    disabled = false,
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`inline-flex min-h-12 items-center justify-center rounded-lg border border-transparent px-7 py-3 text-sm font-semibold tracking-wide text-white outline-none focus-visible:ring-4 focus-visible:ring-[#00A6A6]/20 ${
                disabled
                    ? 'cursor-not-allowed bg-[#AAB5C0]'
                    : 'cursor-pointer bg-[#142B3B] hover:bg-[#1D4056] active:bg-[#0D1C29]'
            }`}
        >
            {label}
        </button>
    )
}

export default DefaultButton