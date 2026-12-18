import React, { useState } from 'react'
import {
    FaArrowRight,
    FaBars,
    FaBolt,
    FaTimes,
    FaChartLine,
} from 'react-icons/fa'

const Nav = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const navmenu = [
        {
            id: 1,
            name: "Home",
            link: "/",
        },
        {
            id: 2,
            name: "About Us",
            link: "/about",
        },
        {
            id: 3,
            name: "Monitor Energy",
            link: "/monitoring",
        },
        {
            id: 4,
            name: "Features",
            link: "/features",
        },
        {
            id: 5,
            name: "Contact",
            link: "/contact-us",
        },
    ]

    return (
        <div className="sticky top-0 z-50 w-full border-b border-[#DCE3EA] bg-white">

            <div className="h-1 w-full bg-[#00A6A6]"></div>

            <div className="w-full px-4 sm:px-6 lg:px-10">
                <div className="flex h-[76px] items-center justify-between gap-4 lg:h-[88px]">

                    <a href="/" className="flex shrink-0 items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#142B3B] text-[#00C2B2] sm:h-12 sm:w-12">
                            <FaBolt className="text-xl" />
                        </div>

                        <div className="flex flex-col">
                            <h1 className="text-lg font-extrabold tracking-tight text-[#142B3B] sm:text-xl">
                                EnergyZenson
                            </h1>

                            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#8493A3] sm:text-[10px]">
                                Energy Monitoring System
                            </p>

                            <p className="mt-0.5 hidden text-[10px] font-semibold text-[#00A6A6] sm:block">
                                Monitor. Analyze. Optimize.
                            </p>
                        </div>
                    </a>

                    <nav className="hidden items-center gap-1 xl:flex">
                        {navmenu.map((data) => (
                            <a
                                key={data.id}
                                href={data.link}
                                className="rounded-lg px-4 py-3 text-[13px] font-semibold text-[#526273] hover:bg-[#EAF3F5] hover:text-[#008C8C]"
                            >
                                {data.name}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 sm:flex">
                        <a
                            href="/sign-in"
                            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#DCE3EA] bg-white px-5 text-sm font-semibold text-[#263445] hover:border-[#00A6A6] hover:bg-[#F7F9FC]"
                        >
                            Login
                        </a>

                        <a
                            href="/monitoring"
                            className="inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-[#142B3B] px-5 text-sm font-semibold text-white hover:bg-[#1D4056]"
                        >
                            <FaChartLine className="text-[#00C2B2]" />
                            Monitor Energy
                            <FaArrowRight className="text-xs text-[#00C2B2]" />
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsMenuOpen(true)}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] text-[#142B3B] hover:border-[#00A6A6] hover:bg-[#EAF3F5] xl:hidden"
                        aria-label="Open menu"
                    >
                        <FaBars className="text-lg" />
                    </button>
                </div>
            </div>

            <div
                className={`fixed inset-0 z-[60] bg-[#142B3B]/40 xl:hidden ${
                    isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
                }`}
                onClick={() => setIsMenuOpen(false)}
            >
                <div
                    className={`absolute right-0 top-0 flex h-full w-[88%] max-w-[390px] flex-col border-l border-[#DCE3EA] bg-white shadow-2xl ${
                        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex items-center justify-between border-b border-[#E8EDF1] px-6 py-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#142B3B] text-[#00C2B2]">
                                <FaBolt className="text-xl" />
                            </div>

                            <div>
                                <h2 className="text-lg font-extrabold tracking-tight text-[#142B3B]">
                                    EnergyZenson
                                </h2>

                                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8493A3]">
                                    Energy Monitoring
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsMenuOpen(false)}
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] text-[#526273] hover:border-[#00A6A6] hover:text-[#00A6A6]"
                            aria-label="Close menu"
                        >
                            <FaTimes className="text-lg" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-6 py-7">
                        <div className="mb-5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#00A6A6]">
                                Navigation
                            </p>

                            <h3 className="mt-1 text-lg font-bold text-[#142B3B]">
                                Explore our platform
                            </h3>
                        </div>

                        <nav className="flex flex-col gap-2">
                            {navmenu.map((data) => (
                                <a
                                    key={data.id}
                                    href={data.link}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center justify-between rounded-lg border border-transparent bg-[#F7F9FC] px-4 py-4 text-sm font-semibold text-[#263445] hover:border-[#DCE3EA] hover:bg-[#EAF3F5] hover:text-[#008C8C]"
                                >
                                    {data.name}
                                    <FaArrowRight className="text-xs text-[#00A6A6]" />
                                </a>
                            ))}
                        </nav>

                        <div className="my-7 border-t border-[#E8EDF1]"></div>

                        <div className="mb-5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#00A6A6]">
                                Account & Services
                            </p>

                            <h3 className="mt-1 text-lg font-bold text-[#142B3B]">
                                Access your account
                            </h3>
                        </div>

                        <div className="flex flex-col gap-3">
                            <a
                                href="/sign-in"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex min-h-12 items-center justify-center rounded-lg border border-[#DCE3EA] bg-white px-5 text-sm font-semibold text-[#263445] hover:border-[#00A6A6] hover:bg-[#F7F9FC]"
                            >
                                Login
                            </a>

                            <a
                                href="/monitoring"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#142B3B] px-5 text-sm font-semibold text-white hover:bg-[#1D4056]"
                            >
                                <FaChartLine className="text-[#00C2B2]" />
                                Monitor Energy
                                <FaArrowRight className="text-xs text-[#00C2B2]" />
                            </a>
                        </div>

                        <div className="mt-8 rounded-xl border border-[#DCE3EA] bg-[#EAF3F5] p-5">
                            <div className="flex items-center gap-3">
                                <FaBolt className="text-xl text-[#00A6A6]" />
                                <p className="text-sm font-bold text-[#142B3B]">
                                    Smarter Energy Management
                                </p>
                            </div>

                            <p className="mt-3 text-xs leading-6 text-[#718096]">
                                Monitor. Analyze. Optimize. Manage your energy
                                with EnergyZenson.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-[#E8EDF1] bg-[#F7F9FC] px-6 py-5">
                        <p className="text-center text-xs font-bold text-[#142B3B]">
                            EnergyZenson
                        </p>

                        <p className="mt-1 text-center text-[10px] text-[#8493A3]">
                            © {new Date().getFullYear()} All rights reserved.
                        </p>
                    </div>
                </div>
            </div>

            <div className="h-[2px] w-full bg-[#EAF3F5]"></div>
        </div>
    )
}

export default Nav