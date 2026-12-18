import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import defaultUser from "../../assets/User.png";
import { useAuth } from "../../context/AuthContext";
import { menus } from "./menus";
import { FaBolt, FaChevronDown, FaUser } from "react-icons/fa";
import API from "../../services/api";
import LanguageSelector from "../others/LanguageSelector";
import './DashSide.css';
import { fetchProfile } from "../../services/profile";


const DashSide = ({ closeSidebar }) => {
    const { auth } = useAuth();
    const location = useLocation();
    const token = auth?.accessToken || localStorage.getItem('access_token');
    const [openMenu, setOpenMenu] = useState(null);
    const [myprofile, setMyProfile] = useState(null);
    const sections = menus[auth?.role] || [];

    useEffect(() => {
        const activeMenu = sections
            .flatMap((section) => section.items)
            .find((item) =>
                item.submenu?.some((sub) =>
                    location.pathname.startsWith(sub.link)
                )
            );

        if (activeMenu) {
            setOpenMenu(activeMenu.name);
        }
    }, [location.pathname, auth?.role]);

    const toggleMenu = (name) => {
        setOpenMenu((prev) => (prev === name ? null : name));
    };

    const loadProfile = async () => {
        try {
            const data = await fetchProfile();
            const profileData = data?.result?.profile;

            if (profileData) {
                setMyProfile(profileData);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        loadProfile();
    }, []);

    const profileImage = myprofile?.profileImage
        ? `${import.meta.env.VITE_APP_API_FILES}/uploads/profile/${myprofile.profileImage}`
        : defaultUser;

    return (
        <aside className="h-screen w-72 bg-white flex flex-col border-r border-[#E3EBEF] overflow-hidden">

            <div className="relative bg-[#142B3B] px-6 pt-7 pb-8 overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full border-[20px] border-white/[0.04]" />
                <div className="absolute right-12 -bottom-16 w-36 h-36 rounded-full bg-[#00A6A6]/10" />
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#00A6A6]" />

                <div className="relative flex items-center gap-3">
                    <div className="flex items-center justify-center w-12 h-12 bg-[#00A6A6] text-white rounded-xl">
                        <FaBolt className="w-6 h-6" />
                    </div>

                    <div className="leading-tight">
                        <h1 className="text-xl font-extrabold tracking-tight text-white">
                            EnergyZenson
                        </h1>
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#B7C9D2] mt-1">
                            Energy Monitoring System
                        </p>
                    </div>
                </div>

                <div className="relative mt-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00C2B2]" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B7C9D2]">
                        Administration Portal
                    </p>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-6 custom-scrollbar">
                <div className="mb-5 px-2">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#8493A3]">
                        Main Navigation
                    </p>
                </div>

                <div className="space-y-7">
                    {sections.map((section) => (
                        <div key={section.section}>
                            <div className="flex items-center gap-3 px-2 mb-3">
                                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8493A3] whitespace-nowrap">
                                    {section.section}
                                </p>
                                <div className="h-px flex-1 bg-[#E8EEF1]" />
                            </div>

                            <div className="space-y-1">
                                {section.items.map((item) => {
                                    const activeSubmenu = item.submenu?.some(
                                        (sub) => location.pathname.startsWith(sub.link)
                                    );

                                    const isActive = item.link
                                        ? location.pathname === item.link ||
                                        (item.link !== "/dashboard" && location.pathname.startsWith(item.link + "/"))
                                        : false;

                                    const isOpen = openMenu === item.name || activeSubmenu;

                                    return (
                                        <div key={item.name}>
                                            {item.submenu ? (
                                                <>
                                                    <button
                                                        onClick={() => toggleMenu(item.name)}
                                                        className={`group relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl ${isOpen
                                                            ? "bg-[#EAF7F6] text-[#008C8C]"
                                                            : "text-[#617584] hover:bg-[#F4F9FA] hover:text-[#008C8C]"
                                                            }`}
                                                    >
                                                        <div className="flex items-center gap-3 min-w-0">
                                                            <span
                                                                className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${isOpen
                                                                    ? "bg-white text-[#00A6A6] border border-[#D6EEEE]"
                                                                    : "bg-[#F2F6F8] text-[#8295A2] group-hover:bg-[#EAF7F6] group-hover:text-[#00A6A6]"
                                                                    }`}
                                                            >
                                                                {item.icon}
                                                            </span>

                                                            <span className="text-[13px] font-semibold truncate">
                                                                {item.name}
                                                            </span>
                                                        </div>

                                                        <FaChevronDown
                                                            className={`w-3 h-3 shrink-0 transition-transform duration-300 ${isOpen
                                                                ? "rotate-180 text-[#00A6A6]"
                                                                : "text-[#9AAAB5]"
                                                                }`}
                                                        />
                                                    </button>

                                                    <AnimatePresence>
                                                        {isOpen && (
                                                            <motion.div
                                                                initial={{ opacity: 0, height: 0, y: -5 }}
                                                                animate={{ opacity: 1, height: "auto", y: 0 }}
                                                                exit={{ opacity: 0, height: 0, y: -5 }}
                                                                transition={{ duration: 0.22 }}
                                                                className="overflow-hidden"
                                                            >
                                                                <div className="relative ml-[2.15rem] mt-1 mb-2 pl-4 border-l-2 border-[#DCEAEC] space-y-1">
                                                                    {item.submenu.map((sub) => (
                                                                        <NavLink
                                                                            key={sub.link}
                                                                            to={sub.link}
                                                                            onClick={() => {
                                                                                window.scrollTo({
                                                                                    top: 0,
                                                                                    behavior: "smooth",
                                                                                });
                                                                                closeSidebar?.();
                                                                            }}
                                                                            className={({ isActive }) =>
                                                                                `relative flex items-center px-3 py-2 rounded-lg text-[12px] ${isActive
                                                                                    ? "bg-[#EAF7F6] text-[#008C8C] font-bold"
                                                                                    : "text-[#8493A3] hover:bg-[#F4F9FA] hover:text-[#263F50]"
                                                                                }`
                                                                            }
                                                                        >
                                                                            {({ isActive }) => (
                                                                                <>
                                                                                    {isActive && (
                                                                                        <span className="absolute -left-[18px] top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#00A6A6] rounded-full" />
                                                                                    )}

                                                                                    <span className="truncate">
                                                                                        {sub.name}
                                                                                    </span>

                                                                                    {isActive && (
                                                                                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00A6A6]" />
                                                                                    )}
                                                                                </>
                                                                            )}
                                                                        </NavLink>
                                                                    ))}
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </>
                                            ) : (
                                                <NavLink
                                                    to={item.link}
                                                    onClick={() => {
                                                        window.scrollTo({
                                                            top: 0,
                                                            behavior: "smooth",
                                                        });
                                                        closeSidebar?.();
                                                    }}
                                                    className={({ isActive }) =>
                                                        `group relative flex items-center gap-3 px-3 py-2.5 rounded-xl ${isActive
                                                            ? "bg-[#EAF7F6] text-[#008C8C] border border-[#D6EEEE]"
                                                            : "text-[#617584] hover:bg-[#F4F9FA] hover:text-[#008C8C]"
                                                        }`
                                                    }
                                                >
                                                    {({ isActive }) => (
                                                        <>
                                                            <span
                                                                className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${isActive
                                                                    ? "bg-white text-[#00A6A6] border border-[#D6EEEE]"
                                                                    : "bg-[#F2F6F8] text-[#8295A2] group-hover:bg-[#EAF7F6] group-hover:text-[#00A6A6]"
                                                                    }`}
                                                            >
                                                                {item.icon}
                                                            </span>

                                                            <span className="text-[13px] font-semibold truncate">
                                                                {item.name}
                                                            </span>

                                                            {isActive && (
                                                                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00A6A6]" />
                                                            )}
                                                        </>
                                                    )}
                                                </NavLink>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-4 border-t border-[#E3EBEF] bg-[#FAFCFD]">
                <div className="flex items-center gap-3 p-3 bg-white border border-[#E3EBEF] rounded-xl">
                    <div className="relative shrink-0">
                        <img
                            src={profileImage}
                            alt="User"
                            onError={(e) => {
                                e.currentTarget.src = defaultUser;
                            }}
                            className="w-10 h-10 object-cover rounded-full border-2 border-[#E3EBEF]"
                        />

                        <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-white" />
                    </div>

                    <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-bold text-[#263F50] truncate">
                            {auth?.user?.username || "User"}
                        </p>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#00A6A6] truncate mt-0.5">
                            {auth?.role || "Role"}
                        </p>
                    </div>

                    <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#EAF7F6] text-[#00A6A6]">
                        <FaUser className="w-4 h-4" />
                    </div>
                </div>

                <p className="text-center text-[9px] font-semibold text-[#91A0AC] mt-3 tracking-[0.12em]">
                    ENERGYZENSON MONITORING
                </p>
            </div>
        </aside>
    );
};

export default DashSide;