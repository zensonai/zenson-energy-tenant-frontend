import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchUserID } from '../../../../services/superadmin'
import {
    FaUser,
    FaEnvelope,
    FaUserShield,
    FaPhone,
    FaIdCard,
    FaGlobe,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaHistory,
    FaArrowLeft,
    FaSyncAlt,
    FaUserCircle,
    FaClock,
    FaShieldAlt,
    FaInfoCircle,
    FaSearch,
    FaChevronLeft,
    FaChevronRight
} from 'react-icons/fa'

const ViewUserData = () => {
    const { id } = useParams()
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [auditlog, setAuditlog] = useState([])
    const [auditSearch, setAuditSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const recordsPerPage = 15

    const fetchuser = async () => {
        try {
            setLoading(true)
            setError('')

            const res = await fetchUserID(id)

            setUser(res.result[0])
            setProfile(res.result[1])
            setAuditlog(res.result[2])
        }
        catch (err) {
            setError(err.response?.data?.message || 'Failed to load user details')
            console.log(err)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchuser()
    }, [id])

    const filteredAuditlog = auditlog.filter((data) => {
        const search = auditSearch.toLowerCase()

        return (
            (data.action || '').toLowerCase().includes(search) ||
            (data.activity || '').toLowerCase().includes(search) ||
            (data.description || '').toLowerCase().includes(search) ||
            (data.message || '').toLowerCase().includes(search) ||
            (data.ipAddress || '').toLowerCase().includes(search)
        )
    })

    const totalPages = Math.ceil(filteredAuditlog.length / recordsPerPage)

    const startIndex = (currentPage - 1) * recordsPerPage
    const endIndex = startIndex + recordsPerPage

    const currentAuditlog = filteredAuditlog.slice(startIndex, endIndex)

    const handleAuditSearch = (e) => {
        setAuditSearch(e.target.value)
        setCurrentPage(1)
    }

    const formatDate = (date) => {
        if (!date) return 'Not Available'

        return new Date(date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
    }

    const DetailItem = ({ icon: Icon, label, value }) => (
        <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#DCE3EA] p-4 transition-colors hover:bg-[#EAF3F5]">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5]">
                <Icon className="text-[#008C8C]" />
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8493A3]">
                    {label}
                </p>

                <p className="mt-1 break-words text-sm font-bold text-[#142B3B]">
                    {value || 'Not Provided'}
                </p>
            </div>
        </div>
    )

    if (loading) {
        return (
            <div className="flex min-h-[300px] w-full items-center justify-center p-5">
                <div className="text-center">
                    <FaSyncAlt className="mx-auto animate-spin text-3xl text-[#008C8C]" />
                    <p className="mt-4 text-sm font-semibold text-[#8493A3]">
                        Loading user information...
                    </p>
                </div>
            </div>
        )
    }

    if (error || !user) {
        return (
            <div className="w-full p-4 sm:p-6 lg:p-8">
                <div className="rounded-xl border border-[#DCE3EA] p-8 text-center">
                    <FaInfoCircle className="mx-auto text-3xl text-[#008C8C]" />

                    <p className="mt-4 text-sm font-semibold text-[#142B3B]">
                        {error || 'User not found'}
                    </p>

                </div>
            </div>
        )
    }

    return (
        <div className="w-full min-w-0 ">

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#008C8C]">
                        <FaUserShield />
                        Super Admin / User Management
                    </div>

                    <h1 className="text-2xl font-black text-[#142B3B] sm:text-3xl">
                        User Details
                    </h1>

                    <p className="mt-2 text-sm text-[#8493A3]">
                        Complete account, profile and activity information.
                    </p>
                </div>

            </div>

            <div className="mb-6 overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white shadow-sm">

                <div className="h-2 bg-[#142B3B]" />

                <div className="p-5 sm:p-7 lg:p-8">

                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

                        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#00C2B2]/40 bg-[#EAF3F5] sm:h-24 sm:w-24">
                            {profile?.profileImage ? (
                                <img
                                    src={`${import.meta.env.VITE_APP_API_FILES}/uploads/profile/${profile?.profileImage}`}
                                    alt="User Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <FaUserCircle className="text-6xl text-[#008C8C]" />
                            )}
                        </div>

                        <div className="min-w-0 flex-1 text-center sm:text-left">

                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                <h2 className="break-words text-xl font-black text-[#142B3B] sm:text-2xl">
                                    {profile?.displayName || `${profile?.firstName || ''} ${profile?.lastName || ''}`.trim() || 'User Profile'}
                                </h2>

                                <span className="mx-auto w-fit rounded-full border border-[#00C2B2]/40 bg-[#EAF3F5] px-3 py-1 text-xs font-bold text-[#008C8C] sm:mx-0">
                                    {user?.roleId?.role || 'No Role Assigned'}
                                </span>
                            </div>

                            <p className="mt-2 break-all text-sm text-[#8493A3]">
                                {user.email}
                            </p>

                            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">

                                <span className="inline-flex items-center gap-2 rounded-lg bg-[#EAF3F5] px-3 py-2 text-xs font-semibold text-[#008C8C]">
                                    <FaShieldAlt />
                                    UGRS Account
                                </span>

                                <span className="inline-flex items-center gap-2 rounded-lg border border-[#DCE3EA] px-3 py-2 text-xs font-semibold text-[#526273]">
                                    <FaCalendarAlt />
                                    Joined {formatDate(user.createdAt)}
                                </span>

                            </div>

                        </div>

                        <div className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-[#DCE3EA] px-6 py-4">
                            <FaHistory className="text-xl text-[#008C8C]" />
                            <h3 className="mt-2 text-2xl font-black text-[#142B3B]">
                                {auditlog.length}
                            </h3>
                            <p className="text-xs font-semibold text-[#8493A3]">
                                Audit Records
                            </p>
                        </div>

                    </div>

                </div>

            </div>

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#8493A3]">
                                Account Role
                            </p>
                            <h3 className="mt-2 break-words text-lg font-black text-[#008C8C]">
                                {user?.roleId?.role || 'Not Assigned'}
                            </h3>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3F5]">
                            <FaUserShield className="text-xl text-[#008C8C]" />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#8493A3]">
                                Audit Activities
                            </p>
                            <h3 className="mt-2 text-2xl font-black text-[#142B3B]">
                                {auditlog.length}
                            </h3>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3F5]">
                            <FaHistory className="text-xl text-[#008C8C]" />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#8493A3]">
                                Profile Information
                            </p>
                            <h3 className="mt-2 text-lg font-black text-[#008C8C]">
                                {profile ? 'Available' : 'Unavailable'}
                            </h3>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3F5]">
                            <FaIdCard className="text-xl text-[#008C8C]" />
                        </div>
                    </div>
                </div>

            </div>

            <div className="mb-6 overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-sm">

                <div className="border-b border-[#DCE3EA] p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3F5]">
                            <FaUserShield className="text-lg text-[#008C8C]" />
                        </div>

                        <div>
                            <h2 className="text-lg font-black text-[#142B3B]">
                                Account Information
                            </h2>
                            <p className="mt-1 text-xs text-[#8493A3]">
                                Registered account details
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">

                    <DetailItem
                        icon={FaEnvelope}
                        label="Email Address"
                        value={user.email}
                    />

                    <DetailItem
                        icon={FaUserShield}
                        label="Assigned Role"
                        value={user?.roleId?.role}
                    />

                    <DetailItem
                        icon={FaCalendarAlt}
                        label="Account Created"
                        value={formatDate(user.createdAt)}
                    />

                    <DetailItem
                        icon={FaClock}
                        label="Last Updated"
                        value={formatDate(user.updatedAt)}
                    />

                    <DetailItem
                        icon={FaIdCard}
                        label="User ID"
                        value={user._id}
                    />

                </div>

            </div>

            <div className="mb-6 overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-sm">

                <div className="border-b border-[#DCE3EA] p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3F5]">
                            <FaIdCard className="text-lg text-[#008C8C]" />
                        </div>

                        <div>
                            <h2 className="text-lg font-black text-[#142B3B]">
                                Personal Profile
                            </h2>
                            <p className="mt-1 text-xs text-[#8493A3]">
                                User-provided personal information
                            </p>
                        </div>
                    </div>
                </div>

                {profile ? (
                    <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">

                        <DetailItem icon={FaUser} label="First Name" value={profile.firstName} />
                        <DetailItem icon={FaUser} label="Middle Name" value={profile.middleName} />
                        <DetailItem icon={FaUser} label="Last Name" value={profile.lastName} />
                        <DetailItem icon={FaUser} label="Display Name" value={profile.displayName} />
                        <DetailItem icon={FaIdCard} label="Title" value={profile.title} />
                        <DetailItem icon={FaCalendarAlt} label="Date of Birth" value={formatDate(profile.dateOfBirth)} />
                        <DetailItem icon={FaUser} label="Gender" value={profile.gender} />
                        <DetailItem icon={FaIdCard} label="NIC" value={profile.nic} />
                        <DetailItem icon={FaIdCard} label="Passport Number" value={profile.passportNumber} />
                        <DetailItem icon={FaGlobe} label="Nationality" value={profile.nationality} />
                        <DetailItem icon={FaPhone} label="Phone Number" value={profile.phone} />
                        <DetailItem icon={FaPhone} label="Alternate Phone" value={profile.alternatePhone} />
                        <DetailItem icon={FaMapMarkerAlt} label="Address Line 1" value={profile.addressLine1} />
                        <DetailItem icon={FaMapMarkerAlt} label="Address Line 2" value={profile.addressLine2} />
                        <DetailItem icon={FaMapMarkerAlt} label="City" value={profile.city} />
                        <DetailItem icon={FaMapMarkerAlt} label="State" value={profile.state} />
                        <DetailItem icon={FaMapMarkerAlt} label="Postal Code" value={profile.postalCode} />
                        <DetailItem icon={FaEnvelope} label="Emergency Contact" value={profile.emergencyContactName} />
                        <DetailItem icon={FaPhone} label="Emergency Phone" value={profile.emergencyContactPhone} />
                        <DetailItem icon={FaUser} label="Emergency Relationship" value={profile.emergencyContactRelationship} />

                    </div>
                ) : (
                    <p className="p-8 text-center text-sm text-[#8493A3]">
                        No profile information available.
                    </p>
                )}

                {profile?.bio && (
                    <div className="border-t border-[#DCE3EA] p-5 sm:p-6">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#8493A3]">
                            Biography
                        </p>
                        <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#526273]">
                            {profile.bio}
                        </p>
                    </div>
                )}

            </div>

            <div className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-sm">

                <div className="flex flex-col gap-3 border-b border-[#DCE3EA] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3F5]">
                            <FaHistory className="text-lg text-[#008C8C]" />
                        </div>

                        <div>
                            <h2 className="text-lg font-black text-[#142B3B]">
                                Audit Log History
                            </h2>
                            <p className="mt-1 text-xs text-[#8493A3]">
                                Recorded user activities
                            </p>
                        </div>
                    </div>

                    <span className="w-fit rounded-full bg-[#EAF3F5] px-4 py-2 text-xs font-bold text-[#008C8C]">
                        {filteredAuditlog.length} / {auditlog.length} Records
                    </span>

                </div>

                <div className="border-b border-[#DCE3EA] p-4 sm:px-6">
                    <div className="relative w-full">
                        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8493A3]" />

                        <input
                            type="text"
                            value={auditSearch}
                            onChange={handleAuditSearch}
                            placeholder="Search audit logs by action, description, message or IP address..."
                            className="w-full rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] py-3 pl-11 pr-4 text-sm text-[#142B3B] outline-none transition-all placeholder:text-[#8493A3] focus:border-[#008C8C] focus:bg-white focus:ring-2 focus:ring-[#008C8C]/10"
                        />
                    </div>
                </div>

                {currentAuditlog.length > 0 ? (
                    <>
                        <div className="divide-y divide-[#DCE3EA]">

                            {currentAuditlog.map((data, index) => (
                                <div
                                    key={data._id || index}
                                    className="flex gap-4 p-4 transition-colors hover:bg-[#EAF3F5] sm:p-5"
                                >
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF3F5]">
                                        <FaHistory className="text-sm text-[#008C8C]" />
                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                                            <h3 className="break-words text-sm font-bold text-[#142B3B]">
                                                {data.action || data.activity || 'User Activity'}
                                            </h3>

                                            <span className="flex shrink-0 items-center gap-2 text-xs text-[#8493A3]">
                                                <FaClock />
                                                {formatDate(data.createdAt)}
                                            </span>

                                        </div>

                                        <p className="mt-2 break-words text-sm leading-6 text-[#526273]">
                                            {data.description || data.message || 'Activity recorded in the system.'}
                                        </p>

                                        {data.ipAddress && (
                                            <p className="mt-2 break-all text-xs text-[#8493A3]">
                                                IP Address: {data.ipAddress}
                                            </p>
                                        )}

                                    </div>

                                </div>
                            ))}

                        </div>

                        <div className="flex flex-col gap-4 border-t border-[#DCE3EA] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

                            <p className="text-xs font-medium text-[#526273]">
                                Showing {startIndex + 1} - {Math.min(endIndex, filteredAuditlog.length)} of {filteredAuditlog.length} records
                            </p>

                            <div className="flex items-center justify-center gap-2">

                                <button
                                    type="button"
                                    onClick={() => setCurrentPage((prev) => prev - 1)}
                                    disabled={currentPage === 1}
                                    className="flex h-9 items-center gap-2 rounded-lg border border-[#DCE3EA] px-3 text-xs font-bold text-[#008C8C] transition-colors hover:bg-[#EAF3F5] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <FaChevronLeft />
                                    Previous
                                </button>

                                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                                    <button
                                        key={page}
                                        type="button"
                                        onClick={() => setCurrentPage(page)}
                                        className={`h-9 min-w-9 rounded-lg px-3 text-xs font-bold transition-colors ${currentPage === page
                                                ? 'bg-[#142B3B] text-white'
                                                : 'border border-[#DCE3EA] text-[#008C8C] hover:bg-[#EAF3F5]'
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    type="button"
                                    onClick={() => setCurrentPage((prev) => prev + 1)}
                                    disabled={currentPage === totalPages}
                                    className="flex h-9 items-center gap-2 rounded-lg border border-[#DCE3EA] px-3 text-xs font-bold text-[#008C8C] transition-colors hover:bg-[#EAF3F5] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                    <FaChevronRight />
                                </button>

                            </div>

                        </div>
                    </>
                ) : (
                    <div className="p-10 text-center">
                        <FaHistory className="mx-auto text-3xl text-[#00C2B2]" />
                        <p className="mt-3 text-sm font-semibold text-[#526273]">
                            {auditSearch ? 'No matching audit records found.' : 'No audit records available.'}
                        </p>
                    </div>
                )}

            </div>

        </div>
    )
}

export default ViewUserData