import React from "react";
import { AlertTriangle, ArrowLeft, Home, ShieldAlert } from "lucide-react";

const DashError = () => {
    return (
        <div className="flex min-h-[80vh] w-full items-center justify-center bg-[#F7F9FC] px-6 py-16">
            <div className="w-full max-w-2xl">
                <div className="relative overflow-hidden rounded-3xl border border-[#DCE3EA] bg-white px-6 py-12 text-center shadow-sm sm:px-12">
                    <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#EAF3F5] opacity-70" />
                    <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#EAF3F5] opacity-50" />

                    <div className="relative">
                        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#EAF3F5]">
                            <AlertTriangle className="h-10 w-10 text-[#00A6A6]" />
                        </div>

                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DCE3EA] bg-[#F7F9FC] px-4 py-2">
                            <ShieldAlert className="h-4 w-4 text-[#00A6A6]" />
                            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#00A6A6]">
                                System Notice
                            </span>
                        </div>

                        <h1 className="mb-2 text-7xl font-black tracking-tight text-[#142B3B] sm:text-8xl">
                            501
                        </h1>

                        <h2 className="mb-4 text-2xl font-bold text-[#142B3B] sm:text-3xl">
                            Feature Not Available
                        </h2>

                        <p className="mx-auto mb-9 max-w-lg text-base leading-7 text-[#8493A3]">
                            The feature you are trying to access is not currently
                            available. Please check back later or contact support
                            if assistance is required.
                        </p>

                        <div className="flex flex-col justify-center gap-3 sm:flex-row">
                            <button
                                onClick={() => (window.location.href = "/Dashboard")}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#142B3B] px-7 py-3.5 font-semibold text-white hover:bg-[#00A6A6]"
                            >
                                <Home className="h-4 w-4" />
                                Go Back Home
                            </button>

                            <a
                                href="#"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE3EA] bg-white px-7 py-3.5 font-semibold text-[#526273] hover:border-[#00A6A6] hover:bg-[#EAF3F5] hover:text-[#00A6A6]"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Contact Support
                            </a>
                        </div>

                        <div className="mx-auto mt-10 h-1 w-16 rounded-full bg-[#00A6A6]" />

                        <p className="mt-4 text-xs font-medium tracking-wide text-[#8493A3]">
                            EnergyZenson · ENERGY MONITORING SYSTEM
                        </p>

                        <p className="mt-2 text-xs text-[#8493A3]">
                            Developed and maintained by{" "}
                            <a
                                href="https://zenson.ai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-[#00A6A6] hover:text-[#142B3B]"
                            >
                                zenson.ai
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashError;