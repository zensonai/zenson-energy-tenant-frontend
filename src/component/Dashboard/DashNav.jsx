import React, { useState, useEffect, useRef } from "react";
import {
    FiBell,
    FiMenu,
    FiX,
    FiUser,
    FiLogOut,
    FiSettings
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import defultUser from "../../assets/User.png";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import DashSide from "./DashSide";
import API from "../../services/api";
import { fetchProfile } from "../../services/profile";

const DashNav = () => {
    const navigate = useNavigate();
    const { auth, logout } = useAuth();
    const token = auth?.accessToken || localStorage.getItem("access_token");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [profile, setProfile] = useState(null);

    const headleLogout = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/logout', {}, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });
            if (res.data.success === true) {
                logout(navigate);
            }
        } catch (err) {
            console.log(err);
            logout(navigate);
        }
    };

    const loadProfile = async () => {
        try {
            const data = await fetchProfile();
            const profileData = data?.result?.profile;

            if (profileData) {
                setProfile(profileData);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        loadProfile();

        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const profileImage = profile?.profileImage
        ? `${import.meta.env.VITE_APP_API_FILES}/uploads/profile/${profile.profileImage}`
        : defultUser;

    return (
        <>
            <motion.header
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="sticky top-0 z-30 w-full border-b border-[#DCE3EA] bg-white/95 backdrop-blur-xl"
            >
                <div className="flex h-16 items-center justify-between px-4 md:px-8 xl:pl-[20rem]">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="rounded-lg p-2 text-[#142B3B] hover:bg-[#EAF3F5] hover:text-[#00A6A6] xl:hidden"
                        >
                            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                        </button>

                        <div>
                            <h1 className="text-base font-bold text-[#142B3B]">
                                Dashboard
                            </h1>
                            <p className="text-xs text-[#8493A3]">
                                Welcome back
                                <span className="ml-1 text-[#00A6A6]">👋</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2" ref={dropdownRef}>
                        <div className="relative">
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className="ml-2 flex items-center gap-2 rounded-xl border border-transparent p-1.5 hover:border-[#DCE3EA] hover:bg-[#F7F9FC]"
                            >
                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    onError={(e) => {
                                        e.currentTarget.src = defultUser;
                                    }}
                                    className="h-9 w-9 rounded-full border border-[#DCE3EA] object-cover"
                                />

                                <div className="mr-1 hidden text-left sm:block">
                                    <p className="max-w-[120px] truncate text-sm font-semibold text-[#142B3B]">
                                        {auth?.user?.username || "User"}
                                    </p>
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#00A6A6]">
                                        {auth?.role || "Role"}
                                    </p>
                                </div>
                            </button>

                            <AnimatePresence>
                                {dropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -15 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 300,
                                            damping: 30
                                        }}
                                        className="absolute right-0 z-50 mt-3 w-72 overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-xl"
                                    >
                                        <div className="flex items-center gap-3 border-b border-[#DCE3EA] bg-[#F7F9FC] p-4">
                                            <div className="relative">
                                                <img
                                                    src={profileImage}
                                                    alt="User"
                                                    onError={(e) => {
                                                        e.currentTarget.src = defultUser;
                                                    }}
                                                    className="h-12 w-12 rounded-full border border-[#DCE3EA] object-cover"
                                                />
                                                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#00A6A6]" />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="truncate font-bold text-[#142B3B]">
                                                    {auth?.user?.username || "User"}
                                                </p>
                                                <p className="truncate text-xs font-semibold uppercase tracking-wide text-[#00A6A6]">
                                                    {auth?.role || "Role"}
                                                </p>
                                                <p className="truncate text-xs text-[#8493A3]">
                                                    {auth?.user?.email || "user@example.com"}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 border-b border-[#DCE3EA] px-3 py-3">
                                            <Link
                                                to="/Dashboard/my-profile"
                                                onClick={() => setDropdownOpen(false)}
                                                className="flex items-center justify-center gap-2 rounded-lg bg-[#EAF3F5] px-2 py-2.5 text-sm font-semibold text-[#142B3B] hover:bg-[#00A6A6] hover:text-white"
                                            >
                                                <FiUser className="h-4 w-4" />
                                                Profile
                                            </Link>

                                            <Link
                                                to="/Dashboard/settings"
                                                onClick={() => setDropdownOpen(false)}
                                                className="flex items-center justify-center gap-2 rounded-lg bg-[#EAF3F5] px-2 py-2.5 text-sm font-semibold text-[#142B3B] hover:bg-[#00A6A6] hover:text-white"
                                            >
                                                <FiSettings className="h-4 w-4" />
                                                Settings
                                            </Link>
                                        </div>

                                        <div className="py-2">
                                            <Link
                                                to="/Dashboard/notifications"
                                                onClick={() => setDropdownOpen(false)}
                                                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-[#526273] hover:bg-[#EAF3F5] hover:text-[#00A6A6]"
                                            >
                                                <FiBell className="h-4 w-4" />
                                                Notifications
                                            </Link>

                                            <button
                                                onClick={headleLogout}
                                                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-[#526273] hover:bg-[#EAF3F5] hover:text-[#00A6A6]"
                                            >
                                                <FiLogOut className="h-4 w-4" />
                                                Logout
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </motion.header>

            <AnimatePresence>
                {searchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-start justify-center bg-[#142B3B]/30 px-4 pt-24 backdrop-blur-sm"
                        onClick={() => setSearchOpen(false)}
                    >
                        <motion.div
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -30, opacity: 0 }}
                            className="w-full max-w-lg rounded-xl border border-[#DCE3EA] bg-white p-5 shadow-xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <input
                                autoFocus
                                placeholder="Search anything..."
                                className="w-full rounded-lg border border-[#DCE3EA] p-3 text-[#263445] outline-none placeholder:text-[#8493A3] focus:border-[#00A6A6] focus:ring-1 focus:ring-[#00A6A6]"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="fixed left-0 top-0 z-50 hidden h-screen w-72 xl:flex">
                <DashSide />
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <div className="xl:hidden">
                        <motion.div
                            initial={{ x: -300 }}
                            animate={{ x: 0 }}
                            exit={{ x: -300 }}
                            className="fixed left-0 top-0 z-50 h-screen w-72 shadow-2xl"
                        >
                            <DashSide closeSidebar={() => setMobileOpen(false)} />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.4 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-40 bg-[#142B3B]"
                            onClick={() => setMobileOpen(false)}
                        />
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default DashNav;