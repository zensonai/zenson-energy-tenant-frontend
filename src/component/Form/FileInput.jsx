import React from 'react';

const FileInput = ({
    label,
    name,
    onChange,
    required = false,
    multiple = false,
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
                type="file"
                name={name}
                id={name}
                onChange={onChange}
                required={required}
                multiple={multiple}
                className="w-full min-h-12 rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] text-[#263445] text-[13px] font-medium outline-none transition-all duration-200 hover:border-[#A5B8C8] hover:bg-white focus:border-[#00A6A6] focus:bg-white focus:ring-[3px] focus:ring-[#00A6A6]/10 file:h-12 file:px-5 file:mr-4 file:border-0 file:border-r file:border-solid file:border-[#DCE3EA] file:bg-[#EAF3F5] file:text-[#087F83] file:text-[13px] file:font-semibold file:cursor-pointer hover:file:bg-[#DCEFF0] [&::-webkit-file-upload-button]:transition-colors"
            />
        </div>
    );
};

export default FileInput;