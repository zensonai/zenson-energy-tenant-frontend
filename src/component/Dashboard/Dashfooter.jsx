import React from "react";
import {
    FaLinkedin,
    FaGithub,
    FaArrowRight,
    FaShieldAlt,
    FaBolt,
    FaChartLine,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const DashFooter = () => {
    const year = new Date().getFullYear();

    const quickLinks = [
        { name: "Dashboard", href: "/dashboard" },
        { name: "My Profile", href: "/dashboard/my-profile" },
        { name: "Notifications", href: "/dashboard/notifications" },
        { name: "Settings", href: "/dashboard/settings" },
        { name: "Support", href: "/dashboard/support" },
    ];

    const socials = [
        { icon: <FaLinkedin />, href: "https://linkedin.com" },
        { icon: <FaGithub />, href: "https://github.com" },
    ];

    return (
        <footer className="mt-10 border-t border-[#DCE3EA] bg-white">
            <div className="mx-auto max-w-7xl px-6 py-12 md:px-8">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-20">

                    <div className="space-y-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#142B3B] text-[#00C2B2]">
                                <FaBolt size={26} />
                            </div>

                            <div>
                                <h1 className="text-xl font-black tracking-tight text-[#142B3B]">
                                    EnergyZenson
                                </h1>

                                <p className="text-[10px] font-bold uppercase tracking-wider text-[#00A6A6]">
                                    Energy Monitoring System
                                </p>
                            </div>
                        </div>

                        <p className="max-w-sm text-sm leading-7 text-[#8493A3]">
                            EnergyZenson is an intelligent energy monitoring
                            platform designed to monitor electricity consumption,
                            track meter performance, monitor transformer data,
                            and provide valuable insights for efficient energy
                            management.
                        </p>

                        <div className="flex items-center gap-2 text-sm font-semibold text-[#263445]">
                            <FaShieldAlt className="text-[#00A6A6]" />
                            <span>Reliable. Intelligent. Efficient.</span>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-[#142B3B]">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-4">
                            {quickLinks.map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.href}
                                    className="group flex w-fit items-center gap-2 text-sm text-[#8493A3] hover:text-[#00A6A6]"
                                >
                                    <FaArrowRight className="h-2.5 w-2.5 text-[#00A6A6] opacity-0 group-hover:opacity-100" />

                                    <span>{link.name}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-[#142B3B]">
                            Energy Monitoring
                        </h3>

                        <div className="mb-6 flex items-center gap-3 text-sm text-[#8493A3]">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                <FaChartLine size={18} />
                            </div>

                            <span>
                                Monitor Consumption. Manage Energy. Improve Efficiency.
                            </span>
                        </div>

                        <div className="flex gap-3">
                            {socials.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] text-[#526273] hover:border-[#00A6A6] hover:bg-[#00A6A6] hover:text-white"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#DCE3EA] pt-7 md:flex-row">
                    <p className="text-center text-xs text-[#8493A3] md:text-left">
                        © {year} EnergyZenson. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#8493A3]">
                        <span>Energy Monitoring System</span>

                        <span className="text-[#00A6A6]">•</span>

                        <span>Developed and maintained by</span>

                        <a
                            href="https://zenson.ai"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#00A6A6] hover:text-[#142B3B]"
                        >
                            zenson.ai
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default DashFooter;