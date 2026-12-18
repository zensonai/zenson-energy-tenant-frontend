import React from 'react'
import {
    FaBolt,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaArrowRight,
} from 'react-icons/fa'

const Footer = () => {
    const footerLinks = [
        {
            id: 1,
            title: "Quick Links",
            links: [
                { id: 1, name: "Home", link: "/" },
                { id: 2, name: "About Us", link: "/about" },
                { id: 3, name: "Features", link: "/features" },
                { id: 4, name: "Contact Us", link: "/contact-us" },
            ]
        },
        {
            id: 2,
            title: "Support",
            links: [
                { id: 2, name: "Monitor Energy", link: "/monitoring" },
            ]
        },
        {
            id: 3,
            title: "Information",
            links: [
                { id: 1, name: "Privacy Policy", link: "/privacy-policy" },
                { id: 2, name: "Terms & Conditions", link: "/terms" },
                { id: 3, name: "Releases", link: "/release" },
            ]
        }
    ]

    return (
        <footer className="bg-white">
            <div className="h-1 w-full bg-[#00A6A6]" />

            <div className="bg-[#142B3B]">
                <div className="w-full px-6 py-12 lg:px-12 xl:px-16">
                    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#00C2B2]">
                                <FaBolt className="text-2xl" />
                            </div>

                            <div>
                                <h2 className="text-2xl font-extrabold tracking-tight text-white">
                                    EnergyZenson
                                </h2>

                                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
                                    Energy Monitoring System
                                </p>
                            </div>
                        </div>

                        <div className="max-w-lg">
                            <p className="text-sm leading-7 text-white/70">
                                A smarter approach to energy management.
                                Monitor consumption, analyze performance,
                                and optimize energy usage through one
                                connected platform.
                            </p>

                            <p className="mt-3 text-xs font-semibold tracking-wide text-[#00C2B2]">
                                Monitor. Analyze. Optimize.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full px-6 py-12 lg:px-12 xl:px-16">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

                    <div>
                        <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#142B3B]">
                            Contact Information
                        </h3>

                        <div className="mt-6 space-y-5">
                            <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                    <FaMapMarkerAlt className="text-sm" />
                                </div>

                                <p className="pt-2 text-sm leading-relaxed text-[#718096]">
                                    Sri Lanka
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                    <FaPhone className="text-sm" />
                                </div>

                                <a
                                    href="tel:+94112345678"
                                    className="text-sm font-medium text-[#647789] hover:text-[#00A6A6]"
                                >
                                    +94 11 234 5678
                                </a>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                    <FaEnvelope className="text-sm" />
                                </div>

                                <a
                                    href="mailto:support@ugrs.lk"
                                    className="break-all text-sm font-medium text-[#647789] hover:text-[#00A6A6]"
                                >
                                    support@ugrs.lk
                                </a>
                            </div>
                        </div>
                    </div>

                    {footerLinks.map((data) => (
                        <div key={data.id}>
                            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#142B3B]">
                                {data.title}
                            </h3>

                            <ul className="mt-6 space-y-4">
                                {data.links.map((link) => (
                                    <li key={link.id}>
                                        <a
                                            href={link.link}
                                            className="group inline-flex items-center gap-2 text-sm font-medium text-[#718096] hover:text-[#00A6A6]"
                                        >
                                            <FaArrowRight className="text-[10px] text-[#00A6A6] opacity-0 group-hover:opacity-100" />
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className="border-t border-[#E8EDF1] bg-[#F7F9FC]">
                <div className="flex w-full flex-col items-center justify-between gap-3 px-6 py-5 text-center sm:flex-row sm:text-left lg:px-12 xl:px-16">
                    <p className="text-xs text-[#8493A3]">
                        © {new Date().getFullYear()}{' '}
                        <a
                            href="/release"
                            className="font-bold text-[#142B3B] hover:text-[#00A6A6]"
                        >
                            EnergyZenson v1.0.0
                        </a>
                        . All rights reserved.
                    </p>

                    <p className="flex items-center gap-2 text-xs font-semibold text-[#647789]">
                        <FaBolt className="text-[#00A6A6]" />
                        Energy Monitoring System
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer