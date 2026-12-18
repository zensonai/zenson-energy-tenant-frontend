import React, { useEffect, useMemo, useState } from 'react'
import {
    FiSearch,
    FiRefreshCw,
    FiChevronLeft,
    FiChevronRight,
    FiShield,
    FiActivity,
    FiClock,
    FiGlobe,
    FiMonitor,
} from 'react-icons/fi'
import Toast from '../../../component/Toast/Toast'
import { fetchmyAuditlogs } from '../../../services/settings'



const ITEMS_PER_PAGE = 15

const AuditLogs = () => {
    const [auditLogs, setAuditLogs] = useState([])
    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [toast, setToast] = useState(null)

    const loadAuditLogs = async () => {
        setLoading(true)

        try {
            const res = await fetchmyAuditlogs()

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

            setAuditLogs(logs)
        } catch (error) {
            setToast({
                success: false,
                message: error.response?.data?.message || 'Failed to load audit logs',
            })
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadAuditLogs()
    }, [])

    const filteredLogs = useMemo(() => {
        const searchValue = search.trim().toLowerCase()

        if (!searchValue) {
            return auditLogs
        }

        return auditLogs.filter((log) => {
            const searchableFields = [
                log.action,
                log.resource,
                log.resourceId,
                log.result,
                log.severity,
                log.reason,
                log.ipAddress,
                log.userAgent,
                log.endpoint,
                log.httpMethod,
                log.policyId,
                log.policyVersion,
                log.abacDecision,
                log.sessionId,
                log.requestId,
                log.createdAt,
                JSON.stringify(log.metadata || {}),
            ]

            return searchableFields.some((value) => {
                return String(value || '').toLowerCase().includes(searchValue)
            })
        })
    }, [auditLogs, search])

    const totalPages = Math.ceil(filteredLogs.length / ITEMS_PER_PAGE)

    const paginatedLogs = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE

        return filteredLogs.slice(startIndex, startIndex + ITEMS_PER_PAGE)
    }, [filteredLogs, currentPage])

    useEffect(() => {
        setCurrentPage(1)
    }, [search])

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages)
        }
    }, [currentPage, totalPages])

    const formatDate = (date) => {
        if (!date) {
            return 'N/A'
        }

        const parsedDate = new Date(date)

        if (isNaN(parsedDate.getTime())) {
            return 'N/A'
        }

        return parsedDate.toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        })
    }

    const getResultStyle = (result) => {
        if (result === 'SUCCESS') {
            return 'bg-green-50 text-green-700'
        } else if (result === 'FAILED') {
            return 'bg-red-50 text-red-700'
        } else if (result === 'DENIED') {
            return 'bg-orange-50 text-orange-700'
        }

        return 'bg-[#EAF3F5] text-[#526273]'
    }

    const getSeverityStyle = (severity) => {
        if (severity === 'LOW') {
            return 'bg-green-50 text-green-700'
        } else if (severity === 'MEDIUM') {
            return 'bg-yellow-50 text-yellow-700'
        } else if (severity === 'HIGH') {
            return 'bg-orange-50 text-orange-700'
        } else if (severity === 'CRITICAL') {
            return 'bg-red-50 text-red-700'
        }

        return 'bg-[#EAF3F5] text-[#526273]'
    }

    const getInitials = (action) => {
        if (!action) {
            return 'A'
        }

        return action
            .split('_')
            .map((word) => word.charAt(0))
            .join('')
            .substring(0, 2)
    }

    const startRecord = filteredLogs.length === 0
        ? 0
        : (currentPage - 1) * ITEMS_PER_PAGE + 1

    const endRecord = Math.min(
        currentPage * ITEMS_PER_PAGE,
        filteredLogs.length
    )

    const renderPagination = () => {
        if (totalPages <= 1) {
            return null
        }

        const pageNumbers = []
        const maxVisiblePages = 5

        let startPage = Math.max(1, currentPage - 2)
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1)
        }

        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i)
        }

        return (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-[#DCE3EA] px-4 py-4 sm:flex-row sm:px-6">
                <p className="text-center text-sm text-[#8493A3]">
                    Showing{' '}
                    <span className="font-semibold text-[#142B3B]">
                        {startRecord}-{endRecord}
                    </span>{' '}
                    of{' '}
                    <span className="font-semibold text-[#142B3B]">
                        {filteredLogs.length}
                    </span>{' '}
                    records
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE3EA] text-[#142B3B] transition hover:bg-[#EAF3F5] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <FiChevronLeft size={18} />
                    </button>

                    {pageNumbers.map((page) => (
                        <button
                            key={page}
                            type="button"
                            onClick={() => setCurrentPage(page)}
                            className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${currentPage === page
                                    ? 'bg-[#142B3B] text-white'
                                    : 'border border-[#DCE3EA] text-[#526273] hover:bg-[#EAF3F5]'
                                }`}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        type="button"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE3EA] text-[#142B3B] transition hover:bg-[#EAF3F5] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <FiChevronRight size={18} />
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full space-y-6">
            {toast && (
                <div className="fixed right-4 top-20 z-50 sm:right-8">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-xl font-semibold text-[#142B3B]">
                        Audit Logs
                    </h2>

                    <p className="mt-1 text-sm text-[#8493A3]">
                        Monitor and review your account activities and security events.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={loadAuditLogs}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCE3EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#142B3B] transition hover:bg-[#EAF3F5] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                    <FiRefreshCw className={loading ? 'animate-spin' : ''} />
                    Refresh
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-[#8493A3]">
                                Total Activities
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-[#142B3B]">
                                {auditLogs.length}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-[#EAF3F5] p-3 text-[#00A6A6]">
                            <FiActivity size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-[#8493A3]">
                                Failed Activities
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-red-600">
                                {auditLogs.filter((log) => log.result === 'FAILED').length}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-red-50 p-3 text-red-600">
                            <FiShield size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-[#8493A3]">
                                Critical Events
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-[#142B3B]">
                                {auditLogs.filter((log) => log.severity === 'CRITICAL').length}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-[#EAF3F5] p-3 text-[#00A6A6]">
                            <FiClock size={22} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="rounded-xl border border-[#DCE3EA] bg-white p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full sm:max-w-md">
                        <FiSearch
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8493A3]"
                            size={18}
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search action, resource, IP, reason..."
                            className="w-full rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] py-3 pl-10 pr-4 text-sm text-[#263445] outline-none transition placeholder:text-[#8493A3] focus:border-[#00A6A6] focus:ring-2 focus:ring-[#00A6A6]/10"
                        />
                    </div>

                    <p className="text-sm text-[#8493A3]">
                        Records:{' '}
                        <span className="font-semibold text-[#142B3B]">
                            {filteredLogs.length}
                        </span>
                    </p>
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white">
                <div className="border-b border-[#DCE3EA] bg-[#F7F9FC] px-5 py-4">
                    <h3 className="font-semibold text-[#142B3B]">
                        Account Activity History
                    </h3>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#DCE3EA] border-t-[#00A6A6]" />
                    </div>
                ) : filteredLogs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                        <FiSearch size={36} className="text-[#00A6A6]" />

                        <h3 className="mt-4 font-semibold text-[#142B3B]">
                            No Audit Logs Found
                        </h3>

                        <p className="mt-1 text-sm text-[#8493A3]">
                            {search
                                ? 'Try searching with different keywords.'
                                : 'There are no account activities to display.'}
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="hidden overflow-x-auto xl:block">
                            <table className="w-full min-w-[1200px] text-left">
                                <thead>
                                    <tr className="border-b border-[#DCE3EA] bg-[#F7F9FC]">
                                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#526273]">
                                            Action
                                        </th>

                                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#526273]">
                                            Resource
                                        </th>

                                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#526273]">
                                            Result
                                        </th>

                                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#526273]">
                                            Severity
                                        </th>

                                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#526273]">
                                            IP Address
                                        </th>

                                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#526273]">
                                            Reason
                                        </th>

                                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#526273]">
                                            Date & Time
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-[#DCE3EA]">
                                    {paginatedLogs.map((log, index) => (
                                        <tr
                                            key={log._id || index}
                                            className="transition hover:bg-[#F7F9FC]"
                                        >
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] text-xs font-bold text-[#00A6A6]">
                                                        {getInitials(log.action)}
                                                    </div>

                                                    <span className="text-sm font-semibold text-[#142B3B]">
                                                        {log.action || 'N/A'}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="text-sm font-medium text-[#263445]">
                                                    {log.resource || 'N/A'}
                                                </p>

                                                <p className="mt-1 max-w-[150px] truncate text-xs text-[#8493A3]">
                                                    {log.resourceId || 'N/A'}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getResultStyle(log.result)}`}>
                                                    {log.result || 'N/A'}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getSeverityStyle(log.severity)}`}>
                                                    {log.severity || 'N/A'}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-sm text-[#526273]">
                                                {log.ipAddress || 'N/A'}
                                            </td>

                                            <td className="max-w-[200px] px-5 py-4 text-sm text-[#526273]">
                                                <p className="line-clamp-2">
                                                    {log.reason || 'N/A'}
                                                </p>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-sm text-[#526273]">
                                                {formatDate(log.createdAt)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="space-y-3 p-4 xl:hidden">
                            {paginatedLogs.map((log, index) => (
                                <div
                                    key={log._id || index}
                                    className="space-y-4 rounded-xl border border-[#DCE3EA] bg-white p-4"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] text-xs font-bold text-[#00A6A6]">
                                                {getInitials(log.action)}
                                            </div>

                                            <div className="min-w-0">
                                                <h4 className="break-words text-sm font-semibold text-[#142B3B]">
                                                    {log.action || 'N/A'}
                                                </h4>

                                                <p className="mt-1 text-xs text-[#8493A3]">
                                                    {log.resource || 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${getResultStyle(log.result)}`}>
                                            {log.result || 'N/A'}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getSeverityStyle(log.severity)}`}>
                                            {log.severity || 'N/A'}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 gap-3 border-t border-[#DCE3EA] pt-3 sm:grid-cols-2">
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A3]">
                                                Reason
                                            </p>
                                            <p className="mt-1 break-words text-sm text-[#263445]">
                                                {log.reason || 'N/A'}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A3]">
                                                IP Address
                                            </p>
                                            <p className="mt-1 break-words text-sm text-[#263445]">
                                                {log.ipAddress || 'N/A'}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A3]">
                                                HTTP Method
                                            </p>
                                            <p className="mt-1 text-sm text-[#263445]">
                                                {log.httpMethod || 'N/A'}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A3]">
                                                ABAC Decision
                                            </p>
                                            <p className="mt-1 break-words text-sm text-[#263445]">
                                                {log.abacDecision || 'N/A'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="border-t border-[#DCE3EA] pt-3">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A3]">
                                            Endpoint
                                        </p>
                                        <p className="mt-1 break-all text-sm text-[#263445]">
                                            {log.endpoint || 'N/A'}
                                        </p>
                                    </div>

                                    <div className="border-t border-[#DCE3EA] pt-3">
                                        <div className="flex items-center gap-2">
                                            <FiMonitor className="shrink-0 text-[#00A6A6]" />

                                            <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A3]">
                                                Device / Browser
                                            </p>
                                        </div>

                                        <p className="mt-2 break-words text-xs leading-relaxed text-[#526273]">
                                            {log.userAgent || 'N/A'}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 border-t border-[#DCE3EA] pt-3 text-xs text-[#526273]">
                                        <FiClock className="shrink-0 text-[#00A6A6]" />
                                        {formatDate(log.createdAt)}
                                    </div>

                                    <div className="border-t border-[#DCE3EA] pt-3">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A3]">
                                            Resource ID
                                        </p>
                                        <p className="mt-1 break-all text-xs text-[#526273]">
                                            {log.resourceId || 'N/A'}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {renderPagination()}
                    </>
                )}
            </div>

            {!loading && auditLogs.length > 0 && (
                <div className="flex flex-col gap-2 rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-4 sm:flex-row sm:items-center">
                    <FiGlobe className="shrink-0 text-[#00A6A6]" />

                    <p className="text-xs leading-relaxed text-[#526273]">
                        Audit records provide a history of account activities,
                        authentication events, and security-related events.
                    </p>
                </div>
            )}
        </div>
    )
}

export default AuditLogs