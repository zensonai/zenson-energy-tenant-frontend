import React, { useEffect, useState } from 'react'
import { fetchUsers } from '../../../../services/superadmin'
import { FaUsers, FaEnvelope, FaUserShield, FaSyncAlt, FaEye, FaSearch, FaTimes } from 'react-icons/fa'

const Users = () => {
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const loadusers = async () => {
        try {
            setLoading(true)
            setError('')

            const res = await fetchUsers()
            setUsers(res.result || [])
        }
        catch (err) {
            setError(err.response?.data?.message || 'Failed to load users')
            console.log(err)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadusers()
    }, [])

    const filteredUsers = users.filter((data) => {
        const searchValue = search.toLowerCase().trim()

        return (
            data?.email?.toLowerCase().includes(searchValue) ||
            data?.roleId?.role?.toLowerCase().includes(searchValue) ||
            data?.accountStatus?.toLowerCase().includes(searchValue) ||
            (data?.emailVerified ? 'verified' : 'not verified').includes(searchValue)
        )
    })

    const formatLastLogin = (date) => {
        if (!date) return 'Never'

        return new Date(date).toLocaleString()
    }

    return (
        <div className="w-full min-w-0">

            <div className="w-full min-w-0">

                <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">

                    <div className="min-w-0">
                        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#008C8C]">
                            <FaUsers />
                            User Management
                        </div>

                        <h1 className="break-words text-2xl font-black text-[#142B3B] sm:text-3xl">
                            Registered Users
                        </h1>

                        <p className="mt-2 text-sm text-[#8493A3]">
                            View and manage all registered platform users.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={loadusers}
                        disabled={loading}
                        className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-[#DCE3EA] bg-white px-5 py-3 text-sm font-bold text-[#008C8C] transition-all duration-300 hover:bg-[#EAF3F5] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        <FaSyncAlt className={loading ? 'animate-spin' : ''} />
                        Refresh Users
                    </button>

                </div>

                <div className="mb-5 grid grid-cols-1 gap-4 sm:mb-6 sm:grid-cols-2">

                    <div className="min-w-0 rounded-xl border border-[#DCE3EA] bg-white p-4 shadow-sm sm:p-5">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-semibold text-[#526273]">
                                    Total Users
                                </p>
                                <h2 className="mt-2 text-2xl font-black text-[#142B3B] sm:text-3xl">
                                    {users.length}
                                </h2>
                            </div>

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] sm:h-12 sm:w-12">
                                <FaUsers className="text-xl text-[#008C8C]" />
                            </div>
                        </div>
                    </div>

                    <div className="min-w-0 rounded-xl border border-[#DCE3EA] bg-white p-4 shadow-sm sm:p-5">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-semibold text-[#526273]">
                                    Available Records
                                </p>
                                <h2 className="mt-2 text-2xl font-black text-[#008C8C] sm:text-3xl">
                                    {loading ? '...' : users.length}
                                </h2>
                            </div>

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] sm:h-12 sm:w-12">
                                <FaUserShield className="text-xl text-[#008C8C]" />
                            </div>
                        </div>
                    </div>

                </div>

                <div className="w-full min-w-0 overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-sm">

                    <div className="flex flex-col gap-4 border-b border-[#DCE3EA] p-4 sm:p-5">

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                            <div>
                                <h2 className="text-lg font-bold text-[#142B3B]">
                                    Users List
                                </h2>

                                <p className="mt-1 text-xs text-[#8493A3]">
                                    All registered users and their account information
                                </p>
                            </div>

                            <span className="w-fit rounded-full bg-[#EAF3F5] px-4 py-2 text-xs font-bold text-[#008C8C]">
                                {filteredUsers.length} Users
                            </span>

                        </div>

                        <div className="relative w-full sm:max-w-md">

                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#8493A3]" />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by email, role or status..."
                                className="w-full rounded-lg border border-[#DCE3EA] bg-white py-3 pl-11 pr-11 text-sm text-[#142B3B] outline-none transition-all duration-300 placeholder:text-[#8493A3] focus:border-[#008C8C] focus:ring-2 focus:ring-[#008C8C]/10"
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch('')}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8493A3] transition-colors hover:text-[#008C8C]"
                                    aria-label="Clear search"
                                >
                                    <FaTimes />
                                </button>
                            )}

                        </div>

                    </div>

                    <div className="w-full overflow-x-auto">

                        <table className="w-full min-w-[1000px] text-left">

                            <thead>
                                <tr className="bg-[#F7F9FC] text-xs uppercase tracking-wider text-[#526273]">
                                    <th className="px-3 py-4 font-bold sm:px-5 md:px-6">#</th>
                                    <th className="px-3 py-4 font-bold sm:px-5 md:px-6">Email Address</th>
                                    <th className="px-3 py-4 font-bold sm:px-5 md:px-6">Role</th>
                                    <th className="px-3 py-4 font-bold sm:px-5 md:px-6">Email Verification</th>
                                    <th className="px-3 py-4 font-bold sm:px-5 md:px-6">Account Status</th>
                                    <th className="px-3 py-4 font-bold sm:px-5 md:px-6">Last Login</th>
                                    <th className="px-3 py-4 font-bold sm:px-5 md:px-6">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-[#DCE3EA]">

                                {loading ? (
                                    <tr>
                                        <td colSpan="7" className="px-4 py-12 text-center text-sm text-[#526273]">
                                            Loading users...
                                        </td>
                                    </tr>
                                ) : error ? (
                                    <tr>
                                        <td colSpan="7" className="px-4 py-12 text-center text-sm font-medium text-[#008C8C]">
                                            {error}
                                        </td>
                                    </tr>
                                ) : filteredUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="px-4 py-12 text-center text-sm text-[#526273]">
                                            {search ? 'No matching users found.' : 'No users found.'}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredUsers.map((data, index) => (
                                        <tr
                                            key={data._id || index}
                                            className="transition-colors duration-200 hover:bg-[#EAF3F5]"
                                        >
                                            <td className="px-3 py-4 text-sm font-semibold text-[#8493A3] sm:px-5 sm:py-5 md:px-6">
                                                {index + 1}
                                            </td>

                                            <td className="break-all px-3 py-4 sm:px-5 sm:py-5 md:px-6">
                                                <div className="flex items-center gap-2 sm:gap-3">
                                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] sm:h-9 sm:w-9">
                                                        <FaEnvelope className="text-sm text-[#008C8C]" />
                                                    </div>

                                                    <span className="text-xs font-semibold text-[#142B3B] sm:text-sm">
                                                        {data.email}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-3 py-4 sm:px-5 sm:py-5 md:px-6">
                                                <span className="inline-flex whitespace-nowrap items-center rounded-full border border-[#00C2B2]/40 bg-[#EAF3F5] px-2 py-1.5 text-xs font-bold text-[#008C8C] sm:px-3">
                                                    {data?.roleId?.role || 'No Role Assigned'}
                                                </span>
                                            </td>

                                            <td className="px-3 py-4 sm:px-5 sm:py-5 md:px-6">
                                                <span className={`inline-flex whitespace-nowrap items-center gap-2 rounded-full px-2 py-1.5 text-xs font-semibold sm:px-3 ${
                                                    data.emailVerified
                                                        ? 'bg-[#EAF3F5] text-[#008C8C]'
                                                        : 'bg-[#FFF1F2] text-[#E11D48]'
                                                }`}>
                                                    <span className={`h-2 w-2 rounded-full ${
                                                        data.emailVerified ? 'bg-[#008C8C]' : 'bg-[#E11D48]'
                                                    }`} />
                                                    {data.emailVerified ? 'Verified' : 'Not Verified'}
                                                </span>
                                            </td>

                                            <td className="px-3 py-4 sm:px-5 sm:py-5 md:px-6">
                                                <span className={`inline-flex whitespace-nowrap items-center gap-2 rounded-full px-2 py-1.5 text-xs font-semibold sm:px-3 ${
                                                    data.accountStatus === 'ACTIVE'
                                                        ? 'bg-[#EAF3F5] text-[#008C8C]'
                                                        : 'bg-[#FFF1F2] text-[#E11D48]'
                                                }`}>
                                                    <span className={`h-2 w-2 rounded-full ${
                                                        data.accountStatus === 'ACTIVE' ? 'bg-[#008C8C]' : 'bg-[#E11D48]'
                                                    }`} />
                                                    {data.accountStatus || 'UNKNOWN'}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-3 py-4 text-xs text-[#526273] sm:px-5 sm:py-5 md:px-6">
                                                {formatLastLogin(data.lastLoginAt)}
                                            </td>

                                            <td className="px-3 py-4 sm:px-5 sm:py-5 md:px-6">
                                                <a
                                                    href={`/dashboard/view-user/${data._id}`}
                                                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#142B3B] px-3 py-2 text-xs font-bold text-white transition-colors duration-300 hover:bg-[#008C8C] sm:px-4 sm:text-sm"
                                                >
                                                    <FaEye />
                                                    View User
                                                </a>
                                            </td>
                                        </tr>
                                    ))
                                )}

                            </tbody>

                        </table>

                    </div>

                    <div className="border-t border-[#DCE3EA] px-4 py-4 sm:px-5">
                        <p className="text-xs text-[#8493A3]">
                            Showing {filteredUsers.length} of {users.length} registered users
                        </p>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Users