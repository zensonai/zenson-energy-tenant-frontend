import React, { useEffect } from "react";
import {
    FaCheckCircle,
    FaTimesCircle,
    FaTimes
} from "react-icons/fa";

const Toast = ({ success, message = "Known ERROR", onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [onClose]);

    const icon = success ? (
        <FaCheckCircle className="h-6 w-6 text-white" />
    ) : (
        <FaTimesCircle className="h-6 w-6 text-white" />
    );

    return (
        <div className="flex w-[20rem] overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-[0_12px_35px_rgba(20,43,59,0.12)]">
            <div className={`flex w-16 shrink-0 items-center justify-center ${
                success ? "bg-[#00A6A6]" : "bg-[#142B3B]"
            }`}>
                <div className="flex h-8 w-8 items-center justify-center">
                    {icon}
                </div>
            </div>

            <div className="flex flex-1 items-stretch bg-white">
                <div className="flex-1 px-5 py-4">
                    <p
                        className={`text-sm font-semibold leading-5 ${
                            success
                                ? "text-[#142B3B]"
                                : "text-[#263445]"
                        }`}
                    >
                        {message}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="flex w-12 shrink-0 items-center justify-center text-[#8493A3] hover:text-[#142B3B]"
                >
                    <FaTimes className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
};

export default Toast;