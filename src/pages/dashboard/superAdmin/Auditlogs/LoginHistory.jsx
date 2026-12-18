import React, { useEffect, useMemo, useState } from 'react'
import {
    FiSearch,
    FiRefreshCw,
    FiChevronLeft,
    FiChevronRight,
    FiMonitor,
    FiGlobe,
    FiShield,
    FiClock,
    FiActivity,
    FiMail
} from 'react-icons/fi'
import { getAuditlogs } from '../../../../services/superadmin'
import Toast from '../../../../component/Toast/Toast'

const ITEMS_PER_PAGE = 10

const LoginHistory = () => {
    const [loginhistory, setLoginHistory] = useState([])
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [toast, setToast] = useState(null)

    const fetchAudioLogs = async () => {
        setLoading(true)

        try {
            const res = await getAuditlogs()

            let logs = []

            if (Array.isArray(res)) {
                logs = res
            } else if (Array.isArray(res?.result)) {
                logs = res.result
            } else if (Array.isArray(res?.result?.auditLogs)) {
                logs = res.result.auditLogs
            } else if (Array.isArray(res?.result?.logs)) {
                logs = res.result.logs
            } else if (Array.isArray(res?.auditLogs)) {
                logs = res.auditLogs
            } else if (Array.isArray(res?.logs)) {
                logs = res.logs
            }

            setLoginHistory(logs.filter(log => log.action === 'LOGIN'))
        } catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message || 'Failed to load login history'
            })
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchAudioLogs()
    }, [])

    const filteredLogs = useMemo(() => {
        return loginhistory.filter(log => {
            const searchValue = search.toLowerCase()

            return (
                log.userId?.email?.toLowerCase().includes(searchValue) ||
                log.action?.toLowerCase().includes(searchValue) ||
                log.result?.toLowerCase().includes(searchValue) ||
                log.severity?.toLowerCase().includes(searchValue) ||
                log.ipAddress?.toLowerCase().includes(searchValue) ||
                log.userAgent?.toLowerCase().includes(searchValue) ||
                log.metadata?.deviceId?.toLowerCase().includes(searchValue)
            )
        })
    }, [loginhistory, search])

    const totalPages = Math.ceil(filteredLogs.length / ITEMS_PER_PAGE)

    const paginatedLogs = filteredLogs.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    )

    useEffect(() => {
        setCurrentPage(1)
    }, [search])

    const formatDate = (date) => {
        if (!date) return 'N/A'

        return new Date(date).toLocaleString()
    }

    const getResultStyle = (result) => {
        if (result === 'SUCCESS') {
            return 'bg-green-50 text-green-700 border-green-200'
        }

        if (result === 'DENIED') {
            return 'bg-red-50 text-red-700 border-red-200'
        }

        return 'bg-gray-50 text-gray-600 border-gray-200'
    }

    const getSeverityStyle = (severity) => {
        if (severity === 'HIGH') {
            return 'bg-red-50 text-red-700 border-red-200'
        }

        if (severity === 'MEDIUM') {
            return 'bg-amber-50 text-amber-700 border-amber-200'
        }

        return 'bg-green-50 text-green-700 border-green-200'
    }

    return (
        <div className="w-full space-y-6">
            {toast && (
                <Toast
                    success={toast.success}
                    message={toast.message}
                    onClose={() => setToast(null)}
                />
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-bold text-[#142B3B]">
                        Login History
                    </h2>
                    <p className="mt-1 text-sm text-[#8493A3]">
                        Review your login attempts and security activity.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={fetchAudioLogs}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#142B3B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#008C8C] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <FiRefreshCw className={loading ? 'animate-spin' : ''} size={16} />
                    Refresh
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-[#8493A3]">
                                Total Login Attempts
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-[#142B3B]">
                                {loginhistory.length}
                            </h3>
                        </div>
                        <div className="rounded-lg bg-[#EAF3F5] p-3 text-[#008C8C]">
                            <FiActivity size={21} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-[#8493A3]">
                                Successful Logins
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-green-600">
                                {loginhistory.filter(log => log.result === 'SUCCESS').length}
                            </h3>
                        </div>
                        <div className="rounded-lg bg-green-50 p-3 text-green-600">
                            <FiShield size={21} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-[#8493A3]">
                                Denied Logins
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-red-600">
                                {loginhistory.filter(log => log.result === 'DENIED').length}
                            </h3>
                        </div>
                        <div className="rounded-lg bg-red-50 p-3 text-red-600">
                            <FiShield size={21} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="rounded-xl border border-[#DCE3EA] bg-white">
                <div className="flex flex-col gap-4 border-b border-[#DCE3EA] p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h3 className="font-semibold text-[#142B3B]">
                            Login Activity Records
                        </h3>
                        <p className="mt-1 text-sm text-[#8493A3]">
                            {filteredLogs.length} records found
                        </p>
                    </div>

                    <div className="relative w-full sm:max-w-sm">
                        <FiSearch
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8493A3]"
                            size={18}
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search login history..."
                            className="w-full rounded-lg border border-[#DCE3EA] bg-white py-2.5 pl-10 pr-4 text-sm text-[#142B3B] outline-none transition placeholder:text-[#8493A3] focus:border-[#008C8C] focus:ring-2 focus:ring-[#008C8C]/10"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1100px] text-left">
                        <thead className="bg-[#F7F9FC]">
                            <tr className="text-xs font-semibold uppercase tracking-wider text-[#526273]">
                                <th className="px-5 py-4">Email Address</th>
                                <th className="px-5 py-4">Action</th>
                                <th className="px-5 py-4">Result</th>
                                <th className="px-5 py-4">Severity</th>
                                <th className="px-5 py-4">IP Address</th>
                                <th className="px-5 py-4">Device</th>
                                <th className="px-5 py-4">Date & Time</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#DCE3EA]">
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="px-5 py-12 text-center text-sm text-[#8493A3]">
                                        Loading login history...
                                    </td>
                                </tr>
                            ) : paginatedLogs.length > 0 ? (
                                paginatedLogs.map((data, index) => {
                                    return (
                                        <tr
                                            key={data._id || index}
                                            className="transition hover:bg-[#F7F9FC]"
                                        >
<td className="px-5 py-4">
    <div className="flex items-center gap-2 text-sm font-medium text-[#526273]">
        <FiMail className="shrink-0 text-[#8493A3]" />
        {data.userId?.email || 'N/A'}
    </div>
</td>
                                            <td className="px-5 py-4">
                                                <span className="inline-flex rounded-md border border-[#DCE3EA] bg-[#EAF3F5] px-2.5 py-1 text-xs font-semibold text-[#008C8C]">
                                                    {data.action}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-semibold ${getResultStyle(data.result)}`}>
                                                    {data.result || 'UNKNOWN'}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-semibold ${getSeverityStyle(data.severity)}`}>
                                                    {data.severity || 'N/A'}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 text-sm font-medium text-[#526273]">
                                                <div className="flex items-center gap-2">
                                                    <FiGlobe className="shrink-0 text-[#8493A3]" />
                                                    {data.ipAddress || 'N/A'}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-start gap-2">
                                                    <FiMonitor className="mt-0.5 shrink-0 text-[#8493A3]" />
                                                    <div>
                                                        <p className="text-sm font-medium text-[#526273]">
                                                            {data.metadata?.deviceId || 'Unknown device'}
                                                        </p>
                                                        <p
                                                            className="mt-1 max-w-[220px] truncate text-xs text-[#8493A3]"
                                                            title={data.userAgent}
                                                        >
                                                            {data.userAgent || 'N/A'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2 whitespace-nowrap text-sm text-[#526273]">
                                                    <FiClock className="shrink-0 text-[#8493A3]" />
                                                    {formatDate(data.createdAt)}
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-5 py-12 text-center">
                                        <FiActivity className="mx-auto mb-3 text-[#8493A3]" size={28} />
                                        <p className="text-sm font-medium text-[#526273]">
                                            No login history found
                                        </p>
                                        <p className="mt-1 text-xs text-[#8493A3]">
                                            Login activity will appear here when available.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#DCE3EA] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-[#8493A3]">
                        Showing {filteredLogs.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0}
                        {' '}to {Math.min(currentPage * ITEMS_PER_PAGE, filteredLogs.length)}
                        {' '}of {filteredLogs.length} records
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1 || totalPages === 0}
                            className="flex items-center gap-1 rounded-lg border border-[#DCE3EA] px-3 py-2 text-sm font-medium text-[#526273] transition hover:border-[#008C8C] hover:text-[#008C8C] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <FiChevronLeft size={16} />
                            Previous
                        </button>

                        <span className="px-2 text-sm font-medium text-[#526273]">
                            {totalPages === 0 ? 0 : currentPage} / {totalPages}
                        </span>

                        <button
                            type="button"
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage >= totalPages || totalPages === 0}
                            className="flex items-center gap-1 rounded-lg border border-[#DCE3EA] px-3 py-2 text-sm font-medium text-[#526273] transition hover:border-[#008C8C] hover:text-[#008C8C] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                            <FiChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginHistory