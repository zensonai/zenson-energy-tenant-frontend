
import React, { useEffect, useState } from 'react'
import { maintenanceLogs } from '../../../../services/location'
import { FiTool, FiMapPin, FiCalendar, FiClock, FiUser, FiCheckCircle, FiActivity, FiFileText, FiRefreshCw, FiAlertCircle, FiPackage, FiPower, FiShield } from 'react-icons/fi'

const MaintenanceLogs = () => {
    const [logs, setLogs] = useState([])

    const fetchlogs = async () => {
        try {
            const res = await maintenanceLogs()
            setLogs(res.result)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchlogs()
    }, [])

    const getStatusStyle = (status) => {
        switch (status) {
            case 'CREATED':
                return 'bg-[#EAF3F5] text-[#00A6A6] border-[#DCE3EA]'
            case 'STARTED':
                return 'bg-[#EAF3F5] text-[#00A6A6] border-[#DCE3EA]'
            case 'INSPECTION_NOTE':
                return 'bg-[#EAF3F5] text-[#00A6A6] border-[#DCE3EA]'
            case 'METER_OFFLINE_TOGGLED':
                return 'bg-[#FEF2F2] text-[#991B1B] border-red-200'
            case 'PART_REPLACED':
                return 'bg-[#EAF3F5] text-[#00A6A6] border-[#DCE3EA]'
            case 'COMPLETED':
                return 'bg-[#EAF3F5] text-[#00A6A6] border-[#DCE3EA]'
            case 'VERIFIED':
                return 'bg-[#EAF3F5] text-[#00A6A6] border-[#DCE3EA]'
            case 'REOPENED':
                return 'bg-[#FEF2F2] text-[#991B1B] border-red-200'
            default:
                return 'bg-[#F7F9FC] text-[#526273] border-[#DCE3EA]'
        }
    }

    const getActionIcon = (status) => {
        switch (status) {
            case 'CREATED':
                return <FiFileText className="text-[#00A6A6] text-lg" />
            case 'STARTED':
                return <FiTool className="text-[#00A6A6] text-lg" />
            case 'INSPECTION_NOTE':
                return <FiFileText className="text-[#00A6A6] text-lg" />
            case 'METER_OFFLINE_TOGGLED':
                return <FiPower className="text-red-600 text-lg" />
            case 'PART_REPLACED':
                return <FiPackage className="text-[#00A6A6] text-lg" />
            case 'COMPLETED':
                return <FiCheckCircle className="text-[#00A6A6] text-lg" />
            case 'VERIFIED':
                return <FiShield className="text-[#00A6A6] text-lg" />
            case 'REOPENED':
                return <FiRefreshCw className="text-red-600 text-lg" />
            default:
                return <FiActivity className="text-[#00A6A6] text-lg" />
        }
    }

    const getActionLabel = (status) => {
        switch (status) {
            case 'CREATED':
                return 'Maintenance Created'
            case 'STARTED':
                return 'Maintenance Started'
            case 'INSPECTION_NOTE':
                return 'Inspection Note'
            case 'METER_OFFLINE_TOGGLED':
                return 'Meter Offline Toggled'
            case 'PART_REPLACED':
                return 'Part Replaced'
            case 'COMPLETED':
                return 'Maintenance Completed'
            case 'VERIFIED':
                return 'Maintenance Verified'
            case 'REOPENED':
                return 'Maintenance Reopened'
            default:
                return status || 'Unknown Action'
        }
    }

    const formatDate = (date) => {
        if (!date) return 'Not available'

        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    const formatTime = (date) => {
        if (!date) return 'Not available'

        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    return (
        <div className="w-full min-h-screen bg-[#F7F9FC]">
            <div className="w-full space-y-6">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#00A6A6] flex items-center justify-center shadow-sm">
                            <FiActivity className="text-white text-xl" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-[#142B3B]">
                                Maintenance Logs
                            </h1>
                            <p className="text-sm text-[#526273] mt-1">
                                Complete maintenance activity history
                            </p>
                        </div>
                    </div>

                    <div className="bg-white border border-[#DCE3EA] rounded-xl px-5 py-3 flex items-center gap-3 shadow-sm">
                        <div className="w-10 h-10 rounded-lg bg-[#EAF3F5] flex items-center justify-center">
                            <FiFileText className="text-[#00A6A6] text-lg" />
                        </div>
                        <div>
                            <p className="text-xs text-[#526273] font-medium">Total Activities</p>
                            <p className="text-xl font-bold text-[#142B3B]">{logs.length}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-white border border-[#DCE3EA] rounded-xl p-4">
                        <p className="text-xs text-[#526273] font-medium">Created</p>
                        <p className="text-2xl font-bold text-[#00A6A6] mt-2">{logs.filter(data => data.status === 'CREATED').length}</p>
                    </div>
                    <div className="bg-white border border-[#DCE3EA] rounded-xl p-4">
                        <p className="text-xs text-[#526273] font-medium">In Progress</p>
                        <p className="text-2xl font-bold text-[#00A6A6] mt-2">{logs.filter(data => data.status === 'STARTED').length}</p>
                    </div>
                    <div className="bg-white border border-[#DCE3EA] rounded-xl p-4">
                        <p className="text-xs text-[#526273] font-medium">Completed</p>
                        <p className="text-2xl font-bold text-[#00A6A6] mt-2">{logs.filter(data => data.status === 'COMPLETED').length}</p>
                    </div>
                    <div className="bg-white border border-[#DCE3EA] rounded-xl p-4">
                        <p className="text-xs text-[#526273] font-medium">Verified</p>
                        <p className="text-2xl font-bold text-[#00A6A6] mt-2">{logs.filter(data => data.status === 'VERIFIED').length}</p>
                    </div>
                </div>

                <div className="bg-white border border-[#DCE3EA] rounded-2xl overflow-hidden shadow-sm">
                    <div className="px-5 sm:px-6 py-5 border-b border-[#DCE3EA]">
                        <h2 className="text-lg font-bold text-[#142B3B]">
                            Activity History
                        </h2>
                        <p className="text-sm text-[#526273] mt-1">
                            Every recorded maintenance action and its current progress
                        </p>
                    </div>

                    {logs.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 px-4">
                            <div className="w-16 h-16 rounded-2xl bg-[#EAF3F5] flex items-center justify-center mb-4">
                                <FiTool className="text-3xl text-[#526273]" />
                            </div>
                            <h3 className="text-lg font-semibold text-[#142B3B]">
                                No Maintenance Logs Found
                            </h3>
                            <p className="text-sm text-[#526273] mt-2 text-center">
                                Maintenance activities will appear here when recorded.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-[#DCE3EA]">
                            {
                                logs.map((data, index) => {
                                    return (
                                        <div className="p-5 sm:p-6 hover:bg-[#F7F9FC] transition-colors duration-200" key={data._id || index}>
                                            <div className="flex flex-col lg:flex-row lg:items-start gap-5">

                                                <div className="flex items-start gap-4 flex-1 min-w-0">
                                                    <div className="w-11 h-11 shrink-0 rounded-xl bg-[#EAF3F5] border border-[#DCE3EA] flex items-center justify-center">
                                                        {getActionIcon(data.status)}
                                                    </div>

                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                                            <h3 className="font-bold text-[#142B3B] text-base">
                                                                {getActionLabel(data.status)}
                                                            </h3>

                                                            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusStyle(data.status)}`}>
                                                                {data.status || 'UNKNOWN'}
                                                            </span>
                                                        </div>

                                                        <p className="text-xs text-[#526273] mb-4 break-all">
                                                            Log ID: {data._id}
                                                        </p>

                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                                            <div className="flex items-start gap-3">
                                                                <FiMapPin className="text-[#00A6A6] mt-1 shrink-0" />
                                                                <div>
                                                                    <p className="text-xs text-[#526273] font-medium">Location</p>
                                                                    <p className="text-sm font-semibold text-[#142B3B] mt-1">
                                                                        {data.locationID?.location_name || 'Location unavailable'}
                                                                    </p>
                                                                    <p className="text-xs text-[#526273] mt-1">
                                                                        {data.locationID?.location_id || 'Location ID unavailable'}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <div className="flex items-start gap-3">
                                                                <FiUser className="text-[#00A6A6] mt-1 shrink-0" />
                                                                <div>
                                                                    <p className="text-xs text-[#526273] font-medium">Performed By</p>
                                                                    <p className="text-sm font-semibold text-[#142B3B] mt-1 break-all">
                                                                        {data.done_by || 'Not available'}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <div className="flex items-start gap-3">
                                                                <FiCalendar className="text-[#00A6A6] mt-1 shrink-0" />
                                                                <div>
                                                                    <p className="text-xs text-[#526273] font-medium">Activity Date</p>
                                                                    <p className="text-sm font-semibold text-[#142B3B] mt-1">
                                                                        {formatDate(data.createdAt)}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <div className="flex items-start gap-3">
                                                                <FiClock className="text-[#00A6A6] mt-1 shrink-0" />
                                                                <div>
                                                                    <p className="text-xs text-[#526273] font-medium">Activity Time</p>
                                                                    <p className="text-sm font-semibold text-[#142B3B] mt-1">
                                                                        {formatTime(data.createdAt)}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                        </div>

                                                        <div className="mt-5 p-4 bg-[#F7F9FC] rounded-xl border border-[#DCE3EA]">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <FiFileText className="text-[#00A6A6]" />
                                                                <p className="text-xs font-bold text-[#526273] uppercase tracking-wide">
                                                                    Activity Details
                                                                </p>
                                                            </div>

                                                            <p className="text-sm text-[#142B3B] leading-relaxed break-words">
                                                                {data.maintenanceNote || 'No additional activity details available.'}
                                                            </p>
                                                        </div>

                                                        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                                                            <div className="flex items-center gap-2">
                                                                <FiCheckCircle className={data.maintenanceID?.location_admin_approved ? 'text-[#00A6A6]' : 'text-[#526273]'} />
                                                                <span className="text-xs text-[#526273]">
                                                                    Location Admin:
                                                                    <span className={`font-semibold ml-1 ${data.maintenanceID?.location_admin_approved ? 'text-[#00A6A6]' : 'text-[#526273]'}`}>
                                                                        {data.maintenanceID?.location_admin_approved ? 'Approved' : 'Pending'}
                                                                    </span>
                                                                </span>
                                                            </div>

                                                            <div className="flex items-center gap-2">
                                                                <FiCheckCircle className={data.maintenanceID?.super_admin_apporved ? 'text-[#00A6A6]' : 'text-red-600'} />
                                                                <span className="text-xs text-[#526273]">
                                                                    Super Admin:
                                                                    <span className={`font-semibold ml-1 ${data.maintenanceID?.super_admin_apporved ? 'text-[#00A6A6]' : 'text-red-700'}`}>
                                                                        {data.maintenanceID?.super_admin_apporved ? 'Approved' : 'Pending'}
                                                                    </span>
                                                                </span>
                                                            </div>
                                                        </div>

                                                    </div>
                                                </div>

                                                <div className="lg:text-right lg:min-w-[150px] lg:border-l lg:border-[#DCE3EA] lg:pl-5">
                                                    <p className="text-xs text-[#526273] font-medium">
                                                        Maintenance Request
                                                    </p>
                                                    <p className="text-sm font-bold text-[#00A6A6] mt-1 break-all">
                                                        {data.maintenanceID?._id || 'Unavailable'}
                                                    </p>
                                                    <p className="text-xs text-[#526273] mt-3">
                                                        Last Updated
                                                    </p>
                                                    <p className="text-xs font-semibold text-[#142B3B] mt-1">
                                                        {formatDate(data.updatedAt)}
                                                    </p>
                                                </div>

                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default MaintenanceLogs
