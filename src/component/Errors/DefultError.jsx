import React from 'react'
import {
    FaArrowLeft,
    FaHouse,
    FaBolt,
    FaTriangleExclamation,
} from 'react-icons/fa6'

const DefultError = () => {
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F8FA] px-5 py-12">

            <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#00A6A6]/[0.05] blur-3xl"></div>
            <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#142B3B]/[0.04] blur-3xl"></div>

            <div className="absolute inset-0 bg-[radial-gradient(#142B3B_1px,transparent_1px)] bg-[size:30px_30px] opacity-[0.035]"></div>

            <div className="relative z-10 w-full max-w-3xl">

                <div className="overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white shadow-[0_15px_50px_rgba(20,43,59,0.06)]">

                    <div className="h-1.5 w-full bg-[#00A6A6]"></div>

                    <div className="px-7 py-12 text-center sm:px-14 sm:py-16">

                        <div className="mb-8 flex justify-center">
                            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#DCE3EA] bg-[#EAF3F5] text-[#00A6A6]">
                                <FaBolt className="text-4xl" />
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 sm:gap-4">
                            <span className="text-7xl font-black tracking-tight text-[#142B3B] sm:text-9xl">
                                4
                            </span>

                            <span className="text-7xl font-black tracking-tight text-[#00A6A6] sm:text-9xl">
                                0
                            </span>

                            <span className="text-7xl font-black tracking-tight text-[#142B3B] sm:text-9xl">
                                4
                            </span>
                        </div>

                        <div className="mt-7">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00A6A6]/20 bg-[#EAF3F5] px-4 py-2">
                                <FaTriangleExclamation className="text-xs text-[#00A6A6]" />
                                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#287C80]">
                                    Page unavailable
                                </span>
                            </div>

                            <h1 className="text-2xl font-extrabold tracking-tight text-[#142B3B] sm:text-3xl">
                                Page Not Found
                            </h1>

                            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#8493A3] sm:text-base">
                                The page you're looking for may have been moved,
                                removed, or is currently unavailable. Please
                                check the address or return to the home page.
                            </p>
                        </div>

                        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">

                            <a
                                href="/"
                                className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-[#142B3B] px-7 py-3 text-sm font-semibold text-white hover:bg-[#1D4056] sm:w-auto"
                            >
                                <FaHouse className="text-sm" />
                                Go Home
                            </a>

                            <button
                                type="button"
                                onClick={() => window.history.back()}
                                className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg border border-[#DCE3EA] bg-white px-7 py-3 text-sm font-semibold text-[#263445] hover:border-[#00A6A6] hover:bg-[#EAF3F5] sm:w-auto"
                            >
                                <FaArrowLeft className="text-sm" />
                                Go Back
                            </button>

                        </div>

                        <div className="mt-11 flex flex-wrap items-center justify-center gap-3 border-t border-[#E8EDF1] pt-7 text-xs font-medium text-[#8493A3]">
                            <FaBolt className="text-[#00A6A6]" />
                            <span>Error 404</span>
                            <span className="text-[#CBD5E1]">|</span>
                            <span>EnergyZenson</span>
                            <span className="text-[#CBD5E1]">|</span>
                            <span>Energy Monitoring System</span>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default DefultError