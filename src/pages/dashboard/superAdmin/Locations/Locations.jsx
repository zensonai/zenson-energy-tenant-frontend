import React, { useEffect, useState } from 'react'
import { fetchLocations } from '../../../../services/location'
import { FaMapMarkerAlt, FaPhoneAlt, FaGlobe, FaUsers, FaUserShield, FaUser, FaCalendarAlt, FaExternalLinkAlt, FaMapMarkedAlt } from 'react-icons/fa'
import DefaultButton from '../../../../component/Buttons/DefaultButton'

const Locations = () => {
    const [locations, setLocations] = useState([])

    const loadLocations = async () => {
        try {
            const res = await fetchLocations()
            setLocations(res.result)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        loadLocations()
    }, [])

    const getStatusStyle = (status) => {
        switch (status) {
            case 'ACTIVE':
                return 'bg-green-50 text-green-700 border-green-200'
            case 'PENDING':
                return 'bg-amber-50 text-amber-700 border-amber-200'
            case 'SUSPENDED':
            case 'LOCKED':
            case 'DISABLED':
                return 'bg-red-50 text-red-700 border-red-200'
            default:
                return 'bg-slate-50 text-slate-600 border-slate-200'
        }
    }

    const getUserName = (user) => {
        if (!user) return 'Not available'
        return user.first_name
            ? `${user.first_name} ${user.last_name || ''}`.trim()
            : user.name || user.email || 'Name not available'
    }

    return (
        <div className="w-full space-y-5">

            <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold text-[#142B3B]">
                            Locations
                        </h1>
                        <p className="mt-1 text-sm text-[#8493A3]">
                            Manage registered locations, administrators and assigned staff.
                        </p>
                    </div>

                    <div className="rounded-lg border border-[#DCE3EA] bg-[#F8FAFC] px-4 py-2 text-center">
                        <p className="text-xs text-[#8493A3]">Total Locations</p>
                        <p className="text-xl font-bold text-[#142B3B]">{locations.length}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {
                    locations.map((data, index) => {
                        const mapAddress = `${data.address || ''}, ${data.region || ''}`.trim()
                        const lastAddressPart = (data.address || '').split(',').pop().trim()
                        const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(lastAddressPart)}&output=embed`
                        const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`

                        return (
                            <div
                                className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-sm transition-shadow hover:shadow-md"
                                key={data._id || index}
                            >
                                <div className="flex items-start justify-between gap-3 border-b border-[#DCE3EA] bg-[#F8FAFC] p-4">
                                    <div className="min-w-0">
                                        <h2 className="truncate text-base font-semibold text-[#142B3B]">
                                            {data.location_name}
                                        </h2>
                                        <p className="mt-1 text-xs text-[#8493A3]">
                                            Location ID: {data.location_id}
                                        </p>
                                    </div>

                                    <span className={`shrink-0 rounded-md border px-2 py-1 text-[10px] font-semibold ${getStatusStyle(data.status)}`}>
                                        {data.status}
                                    </span>
                                </div>

                                <div className="space-y-4 p-4">

                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="rounded-lg border border-[#DCE3EA] p-3">
                                            <p className="text-xs text-[#8493A3]">Region</p>
                                            <p className="mt-1 truncate text-sm font-semibold text-[#142B3B]">
                                                {data.region || 'Not available'}
                                            </p>
                                        </div>

                                        <div className="rounded-lg border border-[#DCE3EA] p-3">
                                            <p className="text-xs text-[#8493A3]">Staff Members</p>
                                            <p className="mt-1 text-sm font-semibold text-[#142B3B]">
                                                {data.location_staff?.length || 0}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2.5">
                                        <div className="flex items-start gap-2">
                                            <FaMapMarkerAlt className="mt-1 shrink-0 text-[#8493A3]" />
                                            <div className="min-w-0">
                                                <p className="text-xs text-[#8493A3]">Address</p>
                                                <p className="text-sm text-[#34495A]">{data.address || 'Not available'}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <FaPhoneAlt className="shrink-0 text-[#8493A3]" />
                                            <div>
                                                <p className="text-xs text-[#8493A3]">Phone</p>
                                                <p className="text-sm text-[#34495A]">{data.phone || 'Not available'}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-2">
                                            <FaGlobe className="mt-1 shrink-0 text-[#8493A3]" />
                                            <div className="min-w-0">
                                                <p className="text-xs text-[#8493A3]">Location URL</p>
                                                {data.location_url ? (
                                                    <a
                                                        href={data.location_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="break-all text-sm text-blue-600 hover:underline"
                                                    >
                                                        {data.location_url}
                                                    </a>
                                                ) : (
                                                    <p className="text-sm text-[#34495A]">Not available</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {data.description && (
                                        <div className="rounded-lg bg-[#F8FAFC] p-3">
                                            <p className="mb-1 text-xs font-semibold text-[#8493A3]">Description</p>
                                            <p className="text-sm leading-5 text-[#34495A]">{data.description}</p>
                                        </div>
                                    )}

                                    <div className="overflow-hidden rounded-lg border border-[#DCE3EA]">
                                        <div className="flex items-center justify-between bg-[#F8FAFC] px-3 py-2">
                                            <p className="flex items-center gap-2 text-xs font-semibold text-[#142B3B]">
                                                <FaMapMarkedAlt className="text-[#8493A3]" />
                                                Google Maps
                                            </p>
                                            <a
                                                href={googleMapsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
                                            >
                                                Open <FaExternalLinkAlt />
                                            </a>
                                        </div>

                                        {mapAddress.replace(/[, ]/g, '') ? (
                                            <iframe
                                                title={`Map of ${data.location_name}`}
                                                src={mapUrl}
                                                className="h-32 w-full border-0"
                                                loading="lazy"
                                                referrerPolicy="no-referrer-when-downgrade"
                                                allowFullScreen
                                            />
                                        ) : (
                                            <div className="flex h-32 items-center justify-center bg-[#F8FAFC] text-xs text-[#8493A3]">
                                                Address unavailable
                                            </div>
                                        )}
                                    </div>

                                    <div className="border-t border-[#DCE3EA] pt-3">
                                        <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#142B3B]">
                                            <FaUserShield className="text-[#8493A3]" />
                                            Location Administrator
                                        </h3>

                                        {data.location_admin ? (
                                            <div className="rounded-lg bg-[#F8FAFC] p-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8EDF2] text-[#34495A]">
                                                        <FaUser />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-semibold text-[#142B3B]">
                                                            {getUserName(data.location_admin)}
                                                        </p>
                                                        <p className="truncate text-xs text-[#8493A3]">
                                                            {data.location_admin.email}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="mt-2 space-y-1 border-t border-[#DCE3EA] pt-2">
                                                    <p className="break-all text-xs text-[#64748B]">User ID: {data.location_admin._id}</p>
                                                    <p className="text-xs text-[#64748B]">Role: {data.location_admin.roleId?.role || data.location_admin.role || 'Not available'}</p>
                                                    <p className="text-xs text-[#64748B]">Account Status: {data.location_admin.accountStatus || 'Not available'}</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <p className="text-xs text-[#8493A3]">Administrator not available.</p>
                                        )}
                                    </div>

                                    <div className="border-t border-[#DCE3EA] pt-3">
                                        <div className="mb-2 flex items-center justify-between">
                                            <h3 className="flex items-center gap-2 text-sm font-semibold text-[#142B3B]">
                                                <FaUsers className="text-[#8493A3]" />
                                                Assigned Staff
                                            </h3>
                                            <span className="rounded-md bg-[#F1F5F9] px-2 py-1 text-xs font-semibold text-[#34495A]">
                                                {data.location_staff?.length || 0}
                                            </span>
                                        </div>

                                        <div className="space-y-2">
                                            {data.location_staff?.length > 0 ? (
                                                data.location_staff.map((staff, staffIndex) => (
                                                    <div key={staff._id || staffIndex} className="rounded-lg border border-[#DCE3EA] p-3">
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8EDF2] text-[#34495A]">
                                                                <FaUser />
                                                            </div>
                                                            <div className="min-w-0">
                                                                <p className="truncate text-sm font-semibold text-[#142B3B]">
                                                                    {getUserName(staff)}
                                                                </p>
                                                                <p className="truncate text-xs text-[#8493A3]">{staff.email}</p>
                                                            </div>
                                                        </div>

                                                        <div className="mt-2 space-y-1 border-t border-[#DCE3EA] pt-2">
                                                            <p className="break-all text-xs text-[#64748B]">User ID: {staff._id}</p>
                                                            <p className="text-xs text-[#64748B]">Role: {staff.roleId?.role || staff.role || 'Not available'}</p>
                                                            <p className="text-xs text-[#64748B]">Account Status: {staff.accountStatus || 'Not available'}</p>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <p className="rounded-lg bg-[#F8FAFC] p-3 text-xs text-[#8493A3]">
                                                    No staff assigned to this location.
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="border-t border-[#DCE3EA] pt-3">
                                        <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#142B3B]">
                                            <FaUser className="text-[#8493A3]" />
                                            Created By
                                        </h3>

                                        {data.created_by ? (
                                            <div className="rounded-lg bg-[#F8FAFC] p-3">
                                                <p className="text-sm font-semibold text-[#142B3B]">
                                                    {getUserName(data.created_by)}
                                                </p>
                                                <p className="mt-1 break-all text-xs text-[#8493A3]">
                                                    {data.created_by.email}
                                                </p>
                                                <p className="mt-2 break-all text-xs text-[#64748B]">
                                                    User ID: {data.created_by._id}
                                                </p>
                                                <p className="mt-1 text-xs text-[#64748B]">
                                                    Role: {data.created_by.roleId?.role || data.created_by.role || 'Not available'}
                                                </p>
                                            </div>
                                        ) : (
                                            <p className="text-xs text-[#8493A3]">Creator information not available.</p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 gap-2 border-t border-[#DCE3EA] pt-3">
                                        <div className="flex items-center gap-2">
                                            <FaCalendarAlt className="text-[#8493A3]" />
                                            <div>
                                                <p className="text-xs text-[#8493A3]">Created At</p>
                                                <p className="text-xs font-medium text-[#34495A]">
                                                    {data.createdAt ? new Date(data.createdAt).toLocaleString() : 'Not available'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <FaCalendarAlt className="text-[#8493A3]" />
                                            <div>
                                                <p className="text-xs text-[#8493A3]">Last Updated</p>
                                                <p className="text-xs font-medium text-[#34495A]">
                                                    {data.updatedAt ? new Date(data.updatedAt).toLocaleString() : 'Not available'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <a href={`/dashboard/location/update-location/${data._id}`}>
                                        <DefaultButton
                                            type='button'
                                            label='Update Location'
                                        />
                                    </a>
                                </div>
                            </div>
                        )
                    })
                }
            </div>


        </div>
    )
}

export default Locations