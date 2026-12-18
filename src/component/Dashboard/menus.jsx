import {
    BiSolidDashboard,
    BiBuildings,
    BiShield,
    BiSolidMegaphone,
} from "react-icons/bi";

import {
    FaUsers,
    FaUserShield,
    FaClipboardList,
    FaChalkboardTeacher,
    FaUserGraduate,
    FaSchool,
    FaBook,
    FaCalendarAlt,
    FaUserCheck,
    FaTasks,
    FaClipboardCheck,
    FaChartLine,
    FaChartBar,
    FaFileAlt,
    FaBullhorn,
    FaEnvelope,
    FaBell,
    FaBuilding,
    FaGraduationCap,
    FaCreditCard,
    FaRobot,
    FaTags,
    FaTools
} from "react-icons/fa";

import {
    MdBusiness,
    MdWorkspacePremium,
    MdSecurity,
    MdSettings,
    MdHistory,
    MdAssessment,
    MdPeople,
    MdAdminPanelSettings,
    MdFolder,
    MdFactCheck,
    MdRateReview,
    MdOutlineChecklistRtl,
    MdEnergySavingsLeaf
} from "react-icons/md";
import { BsDatabaseFillGear, BsFillHouseGearFill } from "react-icons/bs";
import { FaBuildingFlag, FaMoneyBills, FaUserLock, FaMapLocationDot } from "react-icons/fa6";

export const SuperAdmin = [
    {
        section: "Main",
        items: [
            {
                name: "Dashboard",
                link: "/dashboard",
                icon: <BiSolidDashboard />,
            },
            {
                name: "Energy Dashboard",
                link: "/dashboard/energy-dashboard",
                icon: <MdEnergySavingsLeaf />,
            },
        ],
    },

    {
        section: "Location",
        items: [
            {
                name: "Location Management",
                icon: <FaMapLocationDot />,
                submenu: [
                    {
                        name: "Locations",
                        link: "/dashboard/locations",
                    },
                    {
                        name: "Create New Location",
                        link: "/dashboard/location/create",
                    },
                    {
                        name: "Assign/Remove Staff",
                        link: "/dashboard/location/assign-staff",
                    },
                ],
            },
            {
                name: "Location Maintenance",
                icon: <BsFillHouseGearFill />,
                submenu: [
                    {
                        name: "Maintenance",
                        link: "/dashboard/location/maintenance",
                    },
                    {
                        name: "Maintenance Logs",
                        link: "/dashboard/location/maintenance-logs",
                    },
                ],
            },
            {
                name: "Energy Cost",
                icon: <FaMoneyBills />,
                submenu: [
                    {
                        name: "Energy Costs",
                        link: "/dashboard/costs/energy-cost",
                    },
                    {
                        name: "Create Energy Costs",
                        link: "/dashboard/cost/create-energy-cost",
                    },
                ],
            },
        ],
    },

    {
        section: "System",
        items: [
            {
                name: "User Management",
                icon: <BiBuildings />,
                submenu: [
                    {
                        name: "Platform users",
                        link: "/dashboard/platfrom-users",
                    },
                ],
            },
        ],
    },

    {
        section: "Security",
        items: [
            {
                name: "Security Management",
                icon: <MdSecurity />,
                submenu: [
                    {
                        name: "Login history",
                        link: "/dashboard/security/login-history",
                    },
                    {
                        name: "Audit Logs",
                        link: "/dashboard/security/audit-logs",
                    },
                ],
            },
            {
                name: "Access Management",
                icon: <FaUserLock />,
                submenu: [
                    {
                        name: "ABACs",
                        link: "/dashboard/access/abac",
                    },
                ],
            },
        ],
    },
];

export const locationAdmin = [
    {
        section: "Main",
        items: [
            {
                name: "Dashboard",
                link: "/dashboard",
                icon: <BiSolidDashboard />,
            },
        ],
    },
    {
        section: "Location",
        items: [
            {
                name: "Location Management",
                icon: <FaMapLocationDot />,
                submenu: [
                    {
                        name: "My Locations",
                        link: "/dashboard/my-locations",
                    },
                ],
            },
            {
                name: "Location Maintenance",
                icon: <BsFillHouseGearFill />,
                submenu: [
                    {
                        name: "Maintenance",
                        link: "/dashboard/location/maintenance",
                    },
                    {
                        name: "Maintenance Logs",
                        link: "/dashboard/location/maintenance-logs",
                    },
                ],
            },
            {
                name: "Location Staff",
                icon: <FaUsers />,
                submenu: [
                    {
                        name: "Manage Location Staff",
                        link: "/dashboard/location/staff",
                    },
                ],
            },
        ],
    },
];


export const locationStaff = [
    {
        section: "Main",
        items: [
            {
                name: "Dashboard",
                link: "/dashboard",
                icon: <BiSolidDashboard />,
            },
        ],
    },

    {
        section: "Location",
        items: [
            {
                name: "Location Maintenance",
                icon: <BsFillHouseGearFill />,
                submenu: [
                    {
                        name: "Request Maintenance",
                        link: "/dashboard/location/maintenance-request",
                    },
                    {
                        name: "Maintenance",
                        link: "/dashboard/location/maintenance",
                    },
                    {
                        name: "Maintenance Task",
                        link: "/dashboard/location/maintenance-tasks",
                    },
                    {
                        name: "Maintenance Logs",
                        link: "/dashboard/location/maintenance-logs",
                    },
                ],
            },
        ],
    },

];



export const menus = {
    SUPER_ADMIN: SuperAdmin,
    LOCATION_ADMIN: locationAdmin,
    LOCATION_STAFF: locationStaff,
};