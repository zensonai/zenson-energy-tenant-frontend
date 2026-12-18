import React, { useEffect, useState } from 'react'
import {
    FaUsers,
    FaUserShield,
    FaUserTie,
    FaIdBadge,
    FaKey,
    FaLocationDot,
    FaArrowTrendUp,
    FaUserCheck,
    FaUserClock,
    FaLayerGroup,
    FaShieldHalved,
    FaChartPie,
    FaClipboardList,
    FaWrench,
    FaClock,
    FaCircleCheck,
    FaHourglassHalf
} from 'react-icons/fa6'
import { fetchPermissions, fetchRoles, fetchUsers } from '../../../../services/superadmin'
import { fetchLocationMaintenance, fetchLocations } from '../../../../services/location'
import TimeCard from '../../../../component/others/TimeCard'


const AdminCards = () => {
    const [users, setUsers] = useState([])
    const [roles, setRoles] = useState([])
    const [permissions, setPermissions] = useState([])
    const [locations, setLocations] = useState([])
    const [loading, setLoading] = useState(true)
    const [maintenanceRequests, setMaintenanceRequests] = useState([])

    const fetchlocationrequest = async () => {
        try {
            const res = await fetchLocationMaintenance()
            setMaintenanceRequests(Array.isArray(res?.result) ? res.result : [])
        }
        catch (err) {
            console.log(err)
            setMaintenanceRequests([])
        }
    }

    const loadusers = async () => {
        try {
            const res = await fetchUsers()
            setUsers(Array.isArray(res?.result) ? res.result : [])
        }
        catch (err) {
            console.log(err)
            setUsers([])
        }
    }

    const loadRoles = async () => {
        try {
            const res = await fetchRoles()
            setRoles(Array.isArray(res?.result) ? res.result : [])
        }
        catch (err) {
            console.error(err)
            setRoles([])
        }
    }

    const loadPermissions = async () => {
        try {
            const res = await fetchPermissions()
            setPermissions(Array.isArray(res?.result) ? res.result : [])
        }
        catch (err) {
            console.error(err)
            setPermissions([])
        }
    }

    const loadLocations = async () => {
        try {
            const res = await fetchLocations()
            setLocations(Array.isArray(res?.result) ? res.result : [])
        }
        catch (err) {
            console.log(err)
            setLocations([])
        }
    }

    useEffect(() => {
        const loadData = async () => {
            setLoading(true)
            await Promise.all([
                loadusers(),
                loadRoles(),
                loadPermissions(),
                loadLocations(),
                fetchlocationrequest()
            ])
            setLoading(false)
        }

        loadData()
    }, [])

    const getRole = (user) => {
        const role = user.roleId?.role || user.role?.role || user.roleId || user.role
        return typeof role === 'string' ? role.toUpperCase() : ''
    }

    const locationAdminCount = users.filter(user => getRole(user) === 'LOCATION_ADMIN').length
    const locationStaffCount = users.filter(user => getRole(user) === 'LOCATION_STAFF').length
    const superAdminCount = users.filter(user => getRole(user) === 'SUPER_ADMIN').length
    const activeUsers = users.filter(user => user.accountStatus === 'ACTIVE').length
    const inactiveUsers = users.filter(user => user.accountStatus === 'INACTIVE').length
    const totalAssignedUsers = locationAdminCount + locationStaffCount

    const pendingMaintenance = maintenanceRequests.filter(request => request.status === 'PENDING').length
    const ongoingMaintenance = maintenanceRequests.filter(request => request.status === 'MAINTENANCE').length
    const completedMaintenance = maintenanceRequests.filter(request => request.status === 'DONE').length

    const cards = [
        {
            id: 1,
            name: "Total Users",
            icon: FaUsers,
            data_count: users.length,
            sub_test: "All registered system users",
            detail: "User management",
            color: "blue"
        },
        {
            id: 2,
            name: "Super Admins",
            icon: FaShieldHalved,
            data_count: superAdminCount,
            sub_test: "System-level administrators",
            detail: "System administration",
            color: "violet"
        },
        {
            id: 3,
            name: "Location Admins",
            icon: FaUserShield,
            data_count: locationAdminCount,
            sub_test: "Location administrators",
            detail: "Location management",
            color: "emerald"
        },
        {
            id: 4,
            name: "Location Staff",
            icon: FaUserTie,
            data_count: locationStaffCount,
            sub_test: "Registered location staff",
            detail: "Staff management",
            color: "cyan"
        },
        {
            id: 5,
            name: "Active Users",
            icon: FaUserCheck,
            data_count: activeUsers,
            sub_test: "Users with active accounts",
            detail: "Account status",
            color: "green"
        },
        {
            id: 6,
            name: "Inactive Users",
            icon: FaUserClock,
            data_count: inactiveUsers,
            sub_test: "Users with inactive accounts",
            detail: "Account status",
            color: "orange"
        },
        {
            id: 7,
            name: "Roles",
            icon: FaIdBadge,
            data_count: roles.length,
            sub_test: "Configured system roles",
            detail: "Role-based access",
            color: "indigo"
        },
        {
            id: 8,
            name: "Permissions",
            icon: FaKey,
            data_count: permissions.length,
            sub_test: "Available system permissions",
            detail: "Access control",
            color: "pink"
        },
        {
            id: 9,
            name: "Total Locations",
            icon: FaLocationDot,
            data_count: locations.length,
            sub_test: "Registered monitoring locations",
            detail: "Infrastructure",
            color: "sky"
        },
    ]

    const colorStyles = {
        blue: {
            icon: "bg-blue-50 text-blue-600 border-blue-100",
            glow: "bg-blue-100",
            accent: "text-blue-600"
        },
        violet: {
            icon: "bg-violet-50 text-violet-600 border-violet-100",
            glow: "bg-violet-100",
            accent: "text-violet-600"
        },
        emerald: {
            icon: "bg-emerald-50 text-emerald-600 border-emerald-100",
            glow: "bg-emerald-100",
            accent: "text-emerald-600"
        },
        cyan: {
            icon: "bg-cyan-50 text-cyan-600 border-cyan-100",
            glow: "bg-cyan-100",
            accent: "text-cyan-600"
        },
        green: {
            icon: "bg-green-50 text-green-600 border-green-100",
            glow: "bg-green-100",
            accent: "text-green-600"
        },
        orange: {
            icon: "bg-orange-50 text-orange-600 border-orange-100",
            glow: "bg-orange-100",
            accent: "text-orange-600"
        },
        indigo: {
            icon: "bg-indigo-50 text-indigo-600 border-indigo-100",
            glow: "bg-indigo-100",
            accent: "text-indigo-600"
        },
        pink: {
            icon: "bg-pink-50 text-pink-600 border-pink-100",
            glow: "bg-pink-100",
            accent: "text-pink-600"
        },
        sky: {
            icon: "bg-sky-50 text-sky-600 border-sky-100",
            glow: "bg-sky-100",
            accent: "text-sky-600"
        },
        teal: {
            icon: "bg-teal-50 text-teal-600 border-teal-100",
            glow: "bg-teal-100",
            accent: "text-teal-600"
        }
    }

    const userPercentage = users.length
        ? ((activeUsers / users.length) * 100).toFixed(1)
        : '0.0'

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-xl font-bold text-[#153D57]">Administration Overview</h2>
                    <p className="mt-1 text-sm text-[#7893A5]">
                        Centralized overview of system users, access control and locations
                    </p>
                </div>

                <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2">
                    <span className={`h-2 w-2 rounded-full ${loading ? 'bg-amber-400' : 'animate-pulse bg-emerald-500'}`} />
                    <span className="text-xs font-bold text-emerald-700">
                        {loading ? 'Loading overview' : 'System overview updated'}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-[#527187]">Total Users</p>
                            <h3 className="mt-2 text-3xl font-extrabold text-[#153D57]">
                                {loading ? '...' : users.length}
                            </h3>
                            <p className="mt-1 text-xs text-[#7893A5]">Registered accounts</p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-600">
                            <FaUsers className="text-xl" />
                        </div>
                    </div>
                    <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-blue-100 opacity-60" />
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-[#527187]">Active Accounts</p>
                            <h3 className="mt-2 text-3xl font-extrabold text-[#153D57]">
                                {loading ? '...' : activeUsers}
                            </h3>
                            <p className="mt-1 text-xs text-[#7893A5]">{userPercentage}% of total users</p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-600">
                            <FaUserCheck className="text-xl" />
                        </div>
                    </div>
                    <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-emerald-100 opacity-60" />
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-5 shadow-sm">
                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-[#527187]">Access Roles</p>
                            <h3 className="mt-2 text-3xl font-extrabold text-[#153D57]">
                                {loading ? '...' : roles.length}
                            </h3>
                            <p className="mt-1 text-xs text-[#7893A5]">Configured role groups</p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-100 bg-white text-violet-600">
                            <FaIdBadge className="text-xl" />
                        </div>
                    </div>
                    <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-violet-100 opacity-60" />
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-5 shadow-sm">
                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-[#527187]">Locations</p>
                            <h3 className="mt-2 text-3xl font-extrabold text-[#153D57]">
                                {loading ? '...' : locations.length}
                            </h3>
                            <p className="mt-1 text-xs text-[#7893A5]">Registered locations</p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-100 bg-white text-cyan-600">
                            <FaLocationDot className="text-xl" />
                        </div>
                    </div>
                    <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan-100 opacity-60" />
                </div>
            </div>

            <div className="flex flex-col gap-5 xl:flex-row">
                <div className="min-w-0 xl:w-3/4">
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-[#153D57]">System Statistics</h3>
                            <p className="mt-1 text-xs text-[#8AA1B1]">
                                Detailed breakdown of administration resources
                            </p>
                        </div>
                        <FaChartPie className="text-xl text-cyan-600" />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {cards.map((card, index) => {
                            const Icon = card.icon
                            const color = colorStyles[card.color]

                            return (
                                <div
                                    key={card.id}
                                    className="group relative min-w-0 overflow-hidden rounded-2xl border border-[#DCEBF3] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#67C7DF] hover:shadow-lg hover:shadow-[#0891B2]/10"
                                >
                                    <div className="relative z-10 flex items-center justify-between">
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${color.icon} transition-transform duration-300 group-hover:scale-110`}>
                                            <Icon className="text-xl" />
                                        </div>

                                        <span className="text-[10px] font-bold tracking-widest text-[#B5C9D6]">
                                            #{String(index + 1).padStart(2, '0')}
                                        </span>
                                    </div>

                                    <div className="relative z-10 mt-5">
                                        <p className="text-sm font-semibold text-[#527187]">
                                            {card.name}
                                        </p>

                                        <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-[#153D57]">
                                            {loading ? '...' : card.data_count}
                                        </h3>

                                        <p className="mt-1 text-xs font-semibold text-[#0891B2]">
                                            {card.detail}
                                        </p>

                                        <p className="mt-2 text-xs leading-5 text-[#8AA1B1]">
                                            {card.sub_test}
                                        </p>
                                    </div>

                                    <div className="relative z-10 mt-4 flex items-center justify-between border-t border-[#EAF2F6] pt-3">
                                        <div className="flex items-center gap-1.5">
                                            <span className={`h-1.5 w-1.5 rounded-full ${loading ? 'bg-amber-400' : 'bg-emerald-500'}`} />
                                            <span className="text-[10px] font-semibold text-[#7893A5]">
                                                {loading ? 'Loading data' : 'Data available'}
                                            </span>
                                        </div>

                                        <FaArrowTrendUp className={`text-xs ${color.accent}`} />
                                    </div>

                                    <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full ${color.glow} opacity-50 transition-transform duration-300 group-hover:scale-125`} />
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="min-w-0 xl:w-1/4">
                    <div className="mb-4">
                        <TimeCard />
                    </div>
                    

                    <div className="mb-4">
                        <h3 className="text-lg font-bold text-[#153D57]">Maintenance Overview</h3>
                        <p className="mt-1 text-xs text-[#8AA1B1]">
                            Location maintenance activity
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="rounded-2xl border border-[#DCEBF3] bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-[#527187]">Total Requests</p>
                                    <h3 className="mt-2 text-3xl font-extrabold text-[#153D57]">
                                        {loading ? '...' : maintenanceRequests.length}
                                    </h3>
                                    <p className="mt-1 text-xs text-[#8AA1B1]">All maintenance requests</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                                    <FaClipboardList className="text-xl" />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-[#527187]">Pending Requests</p>
                                    <h3 className="mt-2 text-3xl font-extrabold text-amber-600">
                                        {loading ? '...' : pendingMaintenance}
                                    </h3>
                                    <p className="mt-1 text-xs text-[#8AA1B1]">Awaiting attention</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-100 bg-amber-50 text-amber-600">
                                    <FaClock className="text-xl" />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-cyan-100 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-[#527187]">In Progress</p>
                                    <h3 className="mt-2 text-3xl font-extrabold text-cyan-600">
                                        {loading ? '...' : ongoingMaintenance}
                                    </h3>
                                    <p className="mt-1 text-xs text-[#8AA1B1]">Currently being handled</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 text-cyan-600">
                                    <FaWrench className="text-xl" />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-[#527187]">Completed</p>
                                    <h3 className="mt-2 text-3xl font-extrabold text-emerald-600">
                                        {loading ? '...' : completedMaintenance}
                                    </h3>
                                    <p className="mt-1 text-xs text-[#8AA1B1]">Successfully completed</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                                    <FaCircleCheck className="text-xl" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminCards