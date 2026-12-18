import React from 'react';
import { Outlet } from 'react-router-dom';
import DashNav from '../component/Dashboard/DashNav';
import DashFooter from '../component/Dashboard/Dashfooter';
import { useAuth } from '../context/AuthContext';
import { useLocation } from "react-router-dom";
import ScrollToTop from '../services/ScrollToTop';

const Dashboard = () => {

    const { auth } = useAuth()
    const location = useLocation()

    let userdashtext = ''

    if (auth?.user?.role === "SUPER_ADMIN") {
        userdashtext = "Super Admin"
    }
    if (auth?.user?.role === "LOCATION_ADMIN") {
        userdashtext = "Location Admin"
    }

    return (
        <>
            <ScrollToTop />

            <div className="h-screen w-full flex overflow-hidden">

                <div className="flex-1 min-w-0 flex flex-col h-screen">

                    <header className="top-0 left-0 w-full bg-transparent z-20 shrink-0">
                        <DashNav />
                    </header>

                    <div
                        id="dashboard-content"
                        className="xl:ml-72 pb-4 flex-1 min-h-0 min-w-0 overflow-y-auto overflow-x-hidden bg-[#f8f9fa]"
                    >

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-4 px-4 sm:px-6 lg:px-8 2xl:px-10 gap-2">

                            <div className="space-y-1 sm:space-y-2 min-w-0">

                                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 capitalize break-words">
                                    {userdashtext} Dashboard
                                </h1>

                                <p className="text-xs sm:text-sm md:text-base text-gray-500 capitalize break-words">
                                    {location.pathname}
                                </p>

                            </div>

                        </div>

                        <div className="mt-6 px-4 sm:px-6 lg:px-8 2xl:px-10 min-w-0">

                            <Outlet />

                        </div>

                        <footer className="mt-6 w-full min-w-0">

                            <DashFooter />

                        </footer>

                    </div>

                </div>

            </div>
        </>
    );
};

export default Dashboard;