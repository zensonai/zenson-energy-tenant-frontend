
import React, { useEffect, useState } from 'react'
import { approveMaintenanceReqeust, fetchLocationMaintenance } from '../../../../services/location'
import {
    FiTool,
    FiMapPin,
    FiCalendar,
    FiClock,
    FiCheckCircle,
    FiXCircle,
    FiSearch,
    FiFilter,
    FiRefreshCw,
    FiChevronDown
} from 'react-icons/fi'
import { useAuth } from '../../../../context/AuthContext'
import Toast from '../../../../component/Toast/Toast'
import DefaultButton from '../../../../component/Buttons/DefaultButton'

const LocationMaintenanceRequests = () => {
    const [maintenanceRequests, setMaintenanceRequests] = useState([])
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('ALL')
    const [locationApprovalFilter, setLocationApprovalFilter] = useState('ALL')
    const [superAdminApprovalFilter, setSuperAdminApprovalFilter] = useState('ALL')
    const [sortOrder, setSortOrder] = useState('LATEST')
    const { auth } = useAuth()

    const fetchlocationrequest = async () => {
        try {
            const res = await fetchLocationMaintenance()
            setMaintenanceRequests(res.result)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchlocationrequest()
    }, [])

    const headleApproveReqeust = async (e, id) => {
        e.preventDefault()
        setLoading(true)

        try {
            const res = await approveMaintenanceReqeust(id)

            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message,
                })

                setTimeout(() => {
                    window.location.reload()
                }, 3000)
            }
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message,
            })
        }
        finally {
            setLoading(false)
        }
    }

    const filteredMaintenanceRequests = maintenanceRequests
        .filter((data) => {
            const search = searchTerm.toLowerCase().trim()

            const matchesSearch =
                !search ||
                data._id?.toLowerCase().includes(search) ||
                data.locationID?.toLowerCase().includes(search) ||
                data.reqeustNote?.toLowerCase().includes(search)

            const matchesStatus =
                statusFilter === 'ALL' || data.status === statusFilter

            const matchesLocationApproval =
                locationApprovalFilter === 'ALL' ||
                (locationApprovalFilter === 'APPROVED' && data.location_admin_approved === true) ||
                (locationApprovalFilter === 'PENDING' && data.location_admin_approved === false)

            const matchesSuperAdminApproval =
                superAdminApprovalFilter === 'ALL' ||
                (superAdminApprovalFilter === 'APPROVED' && data.super_admin_apporved === true) ||
                (superAdminApprovalFilter === 'PENDING' && data.super_admin_apporved === false)

            return (
                matchesSearch &&
                matchesStatus &&
                matchesLocationApproval &&
                matchesSuperAdminApproval
            )
        })
        .sort((a, b) => {
            const dateA = new Date(a.createdAt).getTime()
            const dateB = new Date(b.createdAt).getTime()

            return sortOrder === 'LATEST'
                ? dateB - dateA
                : dateA - dateB
        })

    const resetFilters = () => {
        setSearchTerm('')
        setStatusFilter('ALL')
        setLocationApprovalFilter('ALL')
        setSuperAdminApprovalFilter('ALL')
        setSortOrder('LATEST')
    }

    return (
        <div className="w-full space-y-8 bg-[#F7F9FC]">
            {toast && (
                <div className="fixed right-5 top-5 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className="flex flex-col gap-2 border-b border-[#DCE3EA] pb-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#00A6A6]">
                    <FiTool />
                    <span>LOCATION MANAGEMENT</span>
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl">
                    Maintenance Requests
                </h2>

                <p className="max-w-2xl text-sm leading-6 text-[#526273]">
                    View, monitor, filter and manage maintenance requests submitted for your location.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="group relative overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-[#526273]">
                                Total Maintenance Requests
                            </p>

                            <h3 className="mt-3 text-4xl font-bold tracking-tight text-[#142B3B]">
                                {maintenanceRequests.length}
                            </h3>

                            <p className="mt-2 text-xs font-medium text-[#526273]">
                                All submitted requests
                            </p>
                        </div>

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3F5] transition duration-300 group-hover:scale-110">
                            <FiTool className="text-2xl text-[#00A6A6]" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white shadow-sm">
                <div className="border-b border-[#DCE3EA] p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <div className="flex items-center gap-2">
                                <FiFilter className="text-lg text-[#00A6A6]" />

                                <h3 className="text-lg font-bold text-[#142B3B]">
                                    Search & Filters
                                </h3>
                            </div>

                            <p className="mt-1 text-sm text-[#526273]">
                                Find and organize maintenance requests using the available filters.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={resetFilters}
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCE3EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#526273] transition hover:border-[#00A6A6] hover:bg-[#EAF3F5] hover:text-[#00A6A6]"
                        >
                            <FiRefreshCw />
                            Reset Filters
                        </button>
                    </div>

                    <div className="mt-6">
                        <div className="relative">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#526273]" />

                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search by request ID, location ID or description..."
                                className="w-full rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] py-3.5 pl-12 pr-4 text-sm text-[#142B3B] outline-none transition placeholder:text-[#9BA7B2] focus:border-[#00A6A6] focus:bg-white focus:ring-2 focus:ring-[#00A6A6]/10"
                            />
                        </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-[#526273]">
                                Request Status
                            </label>

                            <div className="relative">
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="w-full appearance-none rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] px-4 py-3 pr-10 text-sm font-medium text-[#142B3B] outline-none transition focus:border-[#00A6A6] focus:ring-2 focus:ring-[#00A6A6]/10"
                                >
                                    <option value="ALL">All Statuses</option>
                                    <option value="PENDING">Pending</option>
                                    <option value="ACTIVE">Active</option>
                                    <option value="MAINTENANCE">Maintenance</option>
                                </select>

                                <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#526273]" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-[#526273]">
                                Location Admin
                            </label>

                            <div className="relative">
                                <select
                                    value={locationApprovalFilter}
                                    onChange={(e) => setLocationApprovalFilter(e.target.value)}
                                    className="w-full appearance-none rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] px-4 py-3 pr-10 text-sm font-medium text-[#142B3B] outline-none transition focus:border-[#00A6A6] focus:ring-2 focus:ring-[#00A6A6]/10"
                                >
                                    <option value="ALL">All Approvals</option>
                                    <option value="APPROVED">Approved</option>
                                    <option value="PENDING">Pending</option>
                                </select>

                                <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#526273]" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-[#526273]">
                                Super Admin
                            </label>

                            <div className="relative">
                                <select
                                    value={superAdminApprovalFilter}
                                    onChange={(e) => setSuperAdminApprovalFilter(e.target.value)}
                                    className="w-full appearance-none rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 pr-10 text-sm font-medium text-[#991B1B] outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/10"
                                >
                                    <option value="ALL">All Approvals</option>
                                    <option value="APPROVED">Approved</option>
                                    <option value="PENDING">Pending</option>
                                </select>

                                <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#991B1B]" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-[#526273]">
                                Sort By Date
                            </label>

                            <div className="relative">
                                <select
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                    className="w-full appearance-none rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] px-4 py-3 pr-10 text-sm font-medium text-[#142B3B] outline-none transition focus:border-[#00A6A6] focus:ring-2 focus:ring-[#00A6A6]/10"
                                >
                                    <option value="LATEST">Latest First</option>
                                    <option value="OLDEST">Oldest First</option>
                                </select>

                                <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#526273]" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-between gap-2 bg-[#F7F9FC] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                    <div>
                        <p className="text-sm font-bold text-[#142B3B]">
                            Filtered Results
                        </p>

                        <p className="mt-1 text-xs text-[#526273]">
                            Showing {filteredMaintenanceRequests.length} of {maintenanceRequests.length} maintenance requests
                        </p>
                    </div>

                    <span className="w-fit rounded-full border border-[#DCE3EA] bg-white px-4 py-2 text-xs font-bold text-[#00A6A6]">
                        {sortOrder === 'LATEST' ? 'Latest First' : 'Oldest First'}
                    </span>
                </div>
            </div>

            <div className="space-y-5">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                        <h3 className="text-lg font-bold text-[#142B3B]">
                            Request Overview
                        </h3>

                        <p className="mt-1 text-sm text-[#526273]">
                            Review individual maintenance requests and their approval progress.
                        </p>
                    </div>
                </div>

                {filteredMaintenanceRequests.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#DCE3EA] bg-white px-6 py-16 text-center shadow-sm">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF3F5]">
                            <FiTool className="text-3xl text-[#00A6A6]" />
                        </div>

                        <h3 className="mt-5 text-lg font-bold text-[#142B3B]">
                            {maintenanceRequests.length === 0 ? 'No Maintenance Requests' : 'No Matching Requests'}
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-[#526273]">
                            {maintenanceRequests.length === 0
                                ? 'There are currently no maintenance requests available for your location.'
                                : 'No maintenance requests match your current search and filter criteria. Try changing your filters.'}
                        </p>

                        {maintenanceRequests.length > 0 && (
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#EAF3F5] px-5 py-2.5 text-sm font-bold text-[#00A6A6] transition hover:bg-[#DCE3EA]"
                            >
                                <FiRefreshCw />
                                Clear Filters
                            </button>
                        )}
                    </div>
                ) : (
                    filteredMaintenanceRequests.map((data, index) => {
                        return (
                            <div
                                key={data._id || index}
                                className="group overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#00A6A6] hover:shadow-lg"
                            >
                                <div className="flex flex-col gap-6 p-5 sm:p-7">
                                    <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3EA] pb-5 sm:flex-row sm:items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] transition duration-300 group-hover:scale-105">
                                                <FiTool className="text-xl text-[#00A6A6]" />
                                            </div>

                                            <div>
                                                <p className="text-xs font-bold uppercase tracking-widest text-[#00A6A6]">
                                                    Maintenance Request
                                                </p>

                                                <h3 className="mt-1 text-lg font-bold text-[#142B3B]">
                                                    Request #{index + 1}
                                                </h3>
                                            </div>
                                        </div>

                                        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DCE3EA] bg-[#EAF3F5] px-4 py-2 text-xs font-bold text-[#142B3B]">
                                            {data.status === 'ACTIVE' ? (
                                                <FiCheckCircle className="text-[#00A6A6]" />
                                            ) : data.status === 'MAINTENANCE' ? (
                                                <FiTool className="text-[#00A6A6]" />
                                            ) : (
                                                <FiClock className="text-[#00A6A6]" />
                                            )}

                                            {data.status}
                                        </span>
                                    </div>

                                    <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-5 transition duration-300 group-hover:border-[#00A6A6]/30">
                                        <div className="mb-3 flex items-center gap-2">
                                            <span className="h-2 w-2 rounded-full bg-[#00A6A6]" />

                                            <p className="text-xs font-bold uppercase tracking-widest text-[#526273]">
                                                Request Description
                                            </p>
                                        </div>

                                        <p className="text-sm leading-7 text-[#142B3B]">
                                            {data.reqeustNote}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div className="rounded-xl border border-[#DCE3EA] bg-white p-5 transition duration-300 hover:shadow-sm">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5]">
                                                    <FiMapPin className="text-lg text-[#00A6A6]" />
                                                </div>

                                                <span className="text-xs font-bold uppercase tracking-wider text-[#526273]">
                                                    Location ID
                                                </span>
                                            </div>

                                            <p className="mt-4 break-all text-sm font-semibold leading-6 text-[#142B3B]">
                                                {/* {data.locationID} */}
                                                {data.locationID?.location_name || "N/A"}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-[#DCE3EA] bg-white p-5 transition duration-300 hover:shadow-sm">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5]">
                                                    <FiCalendar className="text-lg text-[#00A6A6]" />
                                                </div>

                                                <span className="text-xs font-bold uppercase tracking-wider text-[#526273]">
                                                    Requested Date
                                                </span>
                                            </div>

                                            <p className="mt-4 text-sm font-semibold text-[#142B3B]">
                                                {new Date(data.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="border-t border-[#DCE3EA] pt-6">
                                        <div className="mb-5">
                                            <h4 className="text-base font-bold text-[#142B3B]">
                                                Approval Progress
                                            </h4>

                                            <p className="mt-1 text-xs text-[#526273]">
                                                Track the approval stages of this maintenance request.
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                            <div className="flex flex-col gap-4 rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-5 sm:flex-row sm:items-center sm:justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                                                        <FiCheckCircle className="text-xl text-[#00A6A6]" />
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-bold text-[#142B3B]">
                                                            Location Admin
                                                        </p>

                                                        <p className="mt-1 text-xs text-[#526273]">
                                                            First approval stage
                                                        </p>
                                                    </div>
                                                </div>

                                                <span className="w-fit rounded-full border border-[#DCE3EA] bg-white px-3 py-1.5 text-xs font-bold text-[#00A6A6]">
                                                    {data.location_admin_approved ? 'Approved' : 'Pending'}
                                                </span>
                                            </div>

                                            <div className="flex flex-col gap-4 rounded-xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                                                        <FiCheckCircle className="text-xl text-red-600" />
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-bold text-red-800">
                                                            Super Admin
                                                        </p>

                                                        <p className="mt-1 text-xs text-red-600">
                                                            Final approval stage
                                                        </p>
                                                    </div>
                                                </div>

                                                <span className="w-fit rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-bold text-red-700">
                                                    {data.super_admin_apporved ? 'Approved' : 'Pending'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-4">
                                        <p className="text-xs font-bold uppercase tracking-widest text-[#526273]">
                                            Request Reference
                                        </p>

                                        <p className="mt-2 break-all font-mono text-xs font-semibold leading-6 text-[#142B3B]">
                                            {data._id}
                                        </p>
                                    </div>

                                    {
                                        auth?.user?.role === "LOCATION_ADMIN" && data.location_admin_approved === false ? (
                                            <div className="border-t border-[#DCE3EA] pt-5">
                                                <form onSubmit={(e) => headleApproveReqeust(e, data._id)} method="post">
                                                    <DefaultButton
                                                        type="submit"
                                                        label={loading ? "Approving Request..." : "Approve Request"}
                                                    />
                                                </form>
                                            </div>
                                        ) : data.location_admin_approved === true ? (
                                            <div className="flex items-center gap-3 rounded-xl border border-[#DCE3EA] bg-[#EAF3F5] p-5">
                                                <FiCheckCircle className="shrink-0 text-xl text-[#00A6A6]" />

                                                <div>
                                                    <h1 className="text-sm font-bold text-[#142B3B]">
                                                        This Request Already Approved by Location Admin
                                                    </h1>

                                                    <p className="mt-1 text-xs text-[#526273]">
                                                        This maintenance request has passed the location admin approval stage.
                                                    </p>
                                                </div>
                                            </div>
                                        ) : null
                                    }

                                    {
                                        auth?.user?.role === "SUPER_ADMIN" && data.location_admin_approved === true && data.super_admin_apporved === false ? (
                                            <div className="border-t border-red-200 pt-5">
                                                <form onSubmit={(e) => headleApproveReqeust(e, data._id)} method="post">
                                                    <div className="[&_button]:!border-red-700 [&_button]:!bg-red-700 [&_button]:!text-white [&_button:hover]:!bg-red-800">
                                                        <DefaultButton
                                                            type="submit"
                                                            label={loading ? "Approving Request..." : "Approve Request"}
                                                        />
                                                    </div>
                                                </form>
                                            </div>
                                        ) : data.super_admin_apporved === true ? (
                                            <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-5">
                                                <FiCheckCircle className="shrink-0 text-xl text-red-600" />

                                                <div>
                                                    <h1 className="text-sm font-bold text-red-800">
                                                        This Request Already Approved by Super Admin
                                                    </h1>

                                                    <p className="mt-1 text-xs text-red-600">
                                                        This maintenance request has passed the Super Admin approval stage.
                                                    </p>
                                                </div>
                                            </div>
                                        ) : null
                                    }
                                </div>
                            </div>
                        )
                    })
                )}
            </div>
        </div>
    )
}

export default LocationMaintenanceRequests
