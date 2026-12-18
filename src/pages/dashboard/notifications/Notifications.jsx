import React, { useEffect, useMemo, useState } from 'react'
import {
    FiBell,
    FiCheck,
    FiCheckCircle,
    FiClock,
    FiRefreshCw,
    FiSearch,
    FiInbox,
} from 'react-icons/fi'
import { fetchmyNotifications, readNotification } from '../../../services/notification'
import Toast from '../../../component/Toast/Toast'

const ITEMS_PER_PAGE = 10

const Notifications = () => {
    const [notifications, setNotifications] = useState([])
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('ALL')
    const [currentPage, setCurrentPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [readingID, setReadingID] = useState(null)
    const [toast, setToast] = useState(null)

    const loadNotifications = async () => {
        setLoading(true)

        try {
            const res = await fetchmyNotifications()

            let data = []

            if (Array.isArray(res)) {
                data = res
            } else if (Array.isArray(res?.result)) {
                data = res.result
            } else if (Array.isArray(res?.result?.notifications)) {
                data = res.result.notifications
            } else if (Array.isArray(res?.notifications)) {
                data = res.notifications
            } else if (Array.isArray(res?.data)) {
                data = res.data
            }

            setNotifications(data)
        } catch (error) {
            setToast({
                success: false,
                message: error.response?.data?.message || 'Failed to load notifications',
            })
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadNotifications()
    }, [])

    const formatDate = (date) => {
        if (!date) {
            return 'Date unavailable'
        }

        const parsedDate = new Date(date)

        if (isNaN(parsedDate.getTime())) {
            return 'Date unavailable'
        }

        return parsedDate.toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
    }

    const handleReadNotification = async (notification) => {
        const notificationID = notification._id

        if (!notificationID || notification.isRead || readingID) {
            return
        }

        setReadingID(notificationID)

        try {
            await readNotification(notificationID)

            setNotifications((prev) =>
                prev.map((item) =>
                    item._id === notificationID
                        ? { ...item, isRead: true }
                        : item
                )
            )

            setToast({
                success: true,
                message: 'Notification marked as read',
            })
        } catch (error) {
            setToast({
                success: false,
                message: error.response?.data?.message || 'Failed to mark notification as read',
            })
        } finally {
            setReadingID(null)
        }
    }

    const filteredNotifications = useMemo(() => {
        let result = [...notifications]

        if (filter === 'UNREAD') {
            result = result.filter((notification) => !notification.isRead)
        } else if (filter === 'READ') {
            result = result.filter((notification) => notification.isRead)
        }

        const searchValue = search.trim().toLowerCase()

        if (searchValue) {
            result = result.filter((notification) => {
                return [
                    notification.title,
                    notification.message,
                    notification.type,
                    JSON.stringify(notification.data || {}),
                ].some((value) =>
                    String(value || '').toLowerCase().includes(searchValue)
                )
            })
        }

        return result.sort(
            (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        )
    }, [notifications, search, filter])

    const totalPages = Math.ceil(
        filteredNotifications.length / ITEMS_PER_PAGE
    )

    const paginatedNotifications = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE

        return filteredNotifications.slice(
            startIndex,
            startIndex + ITEMS_PER_PAGE
        )
    }, [filteredNotifications, currentPage])

    useEffect(() => {
        setCurrentPage(1)
    }, [search, filter])

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages)
        }
    }, [currentPage, totalPages])

    const unreadCount = notifications.filter(
        (notification) => !notification.isRead
    ).length

    const readCount = notifications.length - unreadCount

    const startRecord = filteredNotifications.length === 0
        ? 0
        : (currentPage - 1) * ITEMS_PER_PAGE + 1

    const endRecord = Math.min(
        currentPage * ITEMS_PER_PAGE,
        filteredNotifications.length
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
                <p className="text-center text-sm text-[#526273]">
                    Showing{' '}
                    <span className="font-semibold text-[#142B3B]">
                        {startRecord}-{endRecord}
                    </span>{' '}
                    of{' '}
                    <span className="font-semibold text-[#142B3B]">
                        {filteredNotifications.length}
                    </span>{' '}
                    notifications
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE3EA] text-[#142B3B] transition hover:bg-[#EAF3F5] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <span className="text-lg">‹</span>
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
                        <span className="text-lg">›</span>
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
                        Notifications
                    </h2>

                    <p className="mt-1 text-sm text-[#8493A3]">
                        View and manage your account notifications.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={loadNotifications}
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
                                Total Notifications
                            </p>

                            <h3 className="mt-2 text-2xl font-bold text-[#142B3B]">
                                {notifications.length}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-[#EAF3F5] p-3 text-[#00A6A6]">
                            <FiBell size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-[#8493A3]">
                                Unread Notifications
                            </p>

                            <h3 className="mt-2 text-2xl font-bold text-[#142B3B]">
                                {unreadCount}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-[#EAF3F5] p-3 text-[#00C2B2]">
                            <FiInbox size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-[#8493A3]">
                                Read Notifications
                            </p>

                            <h3 className="mt-2 text-2xl font-bold text-[#142B3B]">
                                {readCount}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-[#EAF3F5] p-3 text-[#00A6A6]">
                            <FiCheckCircle size={22} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="rounded-xl border border-[#DCE3EA] bg-white p-4 sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="relative w-full lg:max-w-md">
                        <FiSearch
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8493A3]"
                            size={18}
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search notifications..."
                            className="w-full rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] py-3 pl-10 pr-4 text-sm text-[#263445] outline-none transition placeholder:text-[#8493A3] focus:border-[#00A6A6] focus:ring-2 focus:ring-[#00A6A6]/10"
                        />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { label: 'All', value: 'ALL' },
                            { label: 'Unread', value: 'UNREAD' },
                            { label: 'Read', value: 'READ' },
                        ].map((item) => (
                            <button
                                key={item.value}
                                type="button"
                                onClick={() => setFilter(item.value)}
                                className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${filter === item.value
                                        ? 'bg-[#142B3B] text-white'
                                        : 'border border-[#DCE3EA] bg-white text-[#526273] hover:bg-[#EAF3F5]'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white">
                <div className="border-b border-[#DCE3EA] bg-[#F7F9FC] px-5 py-4">
                    <h3 className="font-semibold text-[#142B3B]">
                        Notification History
                    </h3>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#DCE3EA] border-t-[#00A6A6]" />
                    </div>
                ) : filteredNotifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                        <FiInbox size={38} className="text-[#00A6A6]" />

                        <h3 className="mt-4 font-semibold text-[#142B3B]">
                            No Notifications Found
                        </h3>

                        <p className="mt-1 text-sm text-[#8493A3]">
                            {search || filter !== 'ALL'
                                ? 'Try changing your search or filter.'
                                : 'You currently have no notifications.'}
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="divide-y divide-[#DCE3EA]">
                            {paginatedNotifications.map((notification) => (
                                <div
                                    key={notification._id}
                                    className={`flex flex-col gap-4 p-4 transition sm:flex-row sm:items-start sm:p-5 ${notification.isRead
                                            ? 'bg-white'
                                            : 'bg-[#F7F9FC]'
                                        }`}
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-[#00A6A6]">
                                        <FiBell size={21} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h4 className="break-words text-sm font-semibold text-[#263445]">
                                                {notification.title}
                                            </h4>

                                            {!notification.isRead && (
                                                <span className="rounded-full bg-[#EAF3F5] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#008C8C]">
                                                    New
                                                </span>
                                            )}
                                        </div>

                                        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-[#526273]">
                                            {notification.message}
                                        </p>

                                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                                            <span className="rounded-md border border-[#DCE3EA] bg-white px-2.5 py-1 text-xs font-medium text-[#526273]">
                                                {notification.type}
                                            </span>

                                            <span className="flex items-center gap-1.5 text-xs text-[#8493A3]">
                                                <FiClock size={13} />
                                                {formatDate(notification.createdAt)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 items-center justify-end sm:pt-1">
                                        {notification.isRead ? (
                                            <span className="flex items-center gap-1.5 text-xs font-medium text-[#8493A3]">
                                                <FiCheckCircle size={15} />
                                                Read
                                            </span>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => handleReadNotification(notification)}
                                                disabled={readingID === notification._id || readingID !== null}
                                                className="flex items-center justify-center gap-2 rounded-lg border border-[#DCE3EA] bg-white px-3 py-2 text-xs font-semibold text-[#008C8C] transition hover:bg-[#EAF3F5] disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {readingID === notification._id ? (
                                                    <FiRefreshCw className="animate-spin" size={14} />
                                                ) : (
                                                    <FiCheck size={14} />
                                                )}
                                                Mark as read
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {renderPagination()}
                    </>
                )}
            </div>
        </div>
    )
}

export default Notifications