import React, { useEffect, useState } from 'react'
import { fetchLocatioData } from '../../../services/location'
import {
    MapPin,
    Phone,
    Mail,
    Users,
    UserRound,
    ShieldCheck,
    ExternalLink,
    CreditCard,
} from 'lucide-react'
import defultUser from '../../../assets/User.png'

const LocationStaff = () => {
    const [location, setLocation] = useState(null)
    const [staff, setStaff] = useState([])

    const fetchlocationstff = async () => {
        try {
            const res = await fetchLocatioData()

            if (res?.success) {
                setLocation(res.result)
                setStaff(res?.result?.location_staff || [])
            }
        }
        catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchlocationstff()
    }, [])

    const getProfileImage = (profile) => {
        return profile?.profileImage
            ? `${import.meta.env.VITE_APP_API_FILES}/uploads/profile/${profile.profileImage}`
            : defultUser
    }

    const getFullName = (profile) => {
        return [
            profile?.title,
            profile?.firstName,
            profile?.middleName,
            profile?.lastName,
        ].filter(Boolean).join(' ') || 'N/A'
    }

    const locationAdmin = location?.location_admin

    return (
        <div className="space-y-6 bg-[#F7F9FC]">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-bold text-[#142B3B]">
                        Location Staff
                    </h2>
                    <p className="mt-1 text-sm text-[#8493A3]">
                        Location information and assigned team members.
                    </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#DCE3EA] bg-white px-4 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                        <Users size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-[#8493A3]">
                            Total Staff
                        </p>
                        <p className="text-lg font-bold text-[#142B3B]">
                            {staff.length}
                        </p>
                    </div>
                </div>
            </div>

            {location && (
                <div className="rounded-2xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                            <div className="flex items-center gap-2">
                                <MapPin size={19} className="text-[#00A6A6]" />
                                <h3 className="text-lg font-bold text-[#142B3B]">
                                    {location.location_name}
                                </h3>
                                <span className="rounded-full bg-[#EAF3F5] px-3 py-1 text-[10px] font-semibold text-[#00A6A6]">
                                    {location.status}
                                </span>
                            </div>

                            <p className="mt-2 text-sm text-[#8493A3]">
                                {location.description}
                            </p>
                        </div>

                        {location.location_url && (
                            <a
                                href={location.location_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm font-semibold text-[#00A6A6]"
                            >
                                View Location
                                <ExternalLink size={15} />
                            </a>
                        )}
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-xl bg-[#F7F9FC] p-4">
                            <p className="text-xs text-[#8493A3]">
                                Location ID
                            </p>
                            <p className="mt-1 font-semibold text-[#142B3B]">
                                {location.location_id || 'N/A'}
                            </p>
                        </div>

                        <div className="rounded-xl bg-[#F7F9FC] p-4">
                            <p className="text-xs text-[#8493A3]">
                                Region
                            </p>
                            <p className="mt-1 font-semibold text-[#142B3B]">
                                {location.region || 'N/A'}
                            </p>
                        </div>

                        <div className="rounded-xl bg-[#F7F9FC] p-4">
                            <p className="text-xs text-[#8493A3]">
                                Address
                            </p>
                            <p className="mt-1 font-semibold text-[#142B3B]">
                                {location.address || 'N/A'}
                            </p>
                        </div>

                        <div className="rounded-xl bg-[#F7F9FC] p-4">
                            <p className="text-xs text-[#8493A3]">
                                Phone
                            </p>
                            <p className="mt-1 font-semibold text-[#142B3B]">
                                {location.phone || 'N/A'}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {locationAdmin && (
                <div className="space-y-3">
                    <h3 className="text-base font-bold text-[#142B3B]">
                        Location Admin
                    </h3>

                    <div className="rounded-2xl border border-[#DCE3EA] bg-white p-5">
                        <div className="flex items-center gap-4">
                            <img
                                src={getProfileImage(locationAdmin.profile)}
                                alt="Location Admin"
                                onError={(e) => {
                                    e.currentTarget.src = defultUser
                                }}
                                className="h-14 w-14 rounded-2xl border border-[#DCE3EA] object-cover"
                            />

                            <div className="min-w-0 flex-1">
                                <h4 className="font-bold text-[#142B3B]">
                                    {getFullName(locationAdmin.profile)}
                                </h4>
                                <p className="mt-1 truncate text-sm text-[#8493A3]">
                                    {locationAdmin.email}
                                </p>
                            </div>

                            <span className="rounded-full bg-[#EAF3F5] px-3 py-1 text-xs font-semibold text-[#00A6A6]">
                                {locationAdmin.accountStatus}
                            </span>
                        </div>

                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="flex items-center gap-3 rounded-xl bg-[#F7F9FC] p-3">
                                <UserRound size={17} className="text-[#00A6A6]" />
                                <div>
                                    <p className="text-xs text-[#8493A3]">Gender</p>
                                    <p className="text-sm font-semibold text-[#142B3B]">
                                        {locationAdmin.profile?.gender || 'N/A'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl bg-[#F7F9FC] p-3">
                                <CreditCard size={17} className="text-[#00A6A6]" />
                                <div>
                                    <p className="text-xs text-[#8493A3]">NIC</p>
                                    <p className="text-sm font-semibold text-[#142B3B]">
                                        {locationAdmin.profile?.nic || 'N/A'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl bg-[#F7F9FC] p-3">
                                <ShieldCheck size={17} className="text-[#00A6A6]" />
                                <div>
                                    <p className="text-xs text-[#8493A3]">Role</p>
                                    <p className="text-sm font-semibold text-[#142B3B]">
                                        {locationAdmin.roleId?.role || 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#142B3B]">
                        Staff Members
                    </h3>
                    <span className="text-sm text-[#8493A3]">
                        {staff.length} Members
                    </span>
                </div>

                {staff.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {staff.map((member) => (
                            <div
                                key={member._id}
                                className="overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white"
                            >
                                <div className="h-1.5 bg-[#00A6A6]" />

                                <div className="p-5">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={getProfileImage(member.profile)}
                                            alt={member.profile?.displayName || 'Staff'}
                                            onError={(e) => {
                                                e.currentTarget.src = defultUser
                                            }}
                                            className="h-14 w-14 rounded-2xl border border-[#DCE3EA] object-cover"
                                        />

                                        <div className="min-w-0 flex-1">
                                            <h4 className="truncate font-bold text-[#142B3B]">
                                                {member.profile?.displayName || getFullName(member.profile)}
                                            </h4>
                                            <p className="mt-1 truncate text-xs text-[#8493A3]">
                                                {member.roleId?.role || 'N/A'}
                                            </p>
                                        </div>

                                        <span className="rounded-full bg-[#EAF3F5] px-2.5 py-1 text-[10px] font-semibold text-[#00A6A6]">
                                            {member.accountStatus}
                                        </span>
                                    </div>

                                    <div className="mt-5 space-y-3">
                                        <div className="flex items-center gap-3 rounded-xl bg-[#F7F9FC] p-3">
                                            <Mail size={17} className="shrink-0 text-[#00A6A6]" />
                                            <div className="min-w-0">
                                                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8493A3]">
                                                    Email
                                                </p>
                                                <p className="truncate text-sm font-medium text-[#142B3B]">
                                                    {member.email || 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="rounded-xl border border-[#DCE3EA] p-3">
                                                <p className="text-xs text-[#8493A3]">
                                                    Gender
                                                </p>
                                                <p className="mt-1 text-sm font-semibold text-[#142B3B]">
                                                    {member.profile?.gender || 'N/A'}
                                                </p>
                                            </div>

                                            <div className="rounded-xl border border-[#DCE3EA] p-3">
                                                <p className="text-xs text-[#8493A3]">
                                                    NIC
                                                </p>
                                                <p className="mt-1 break-all text-sm font-semibold text-[#142B3B]">
                                                    {member.profile?.nic || 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="rounded-xl border border-[#DCE3EA] p-3">
                                            <p className="text-xs text-[#8493A3]">
                                                Nationality
                                            </p>
                                            <p className="mt-1 text-sm font-semibold text-[#142B3B]">
                                                {member.profile?.nationality || 'N/A'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-[#DCE3EA] bg-white px-6 py-12 text-center">
                        <Users size={32} className="mx-auto text-[#00A6A6]" />
                        <h4 className="mt-3 font-bold text-[#142B3B]">
                            No Staff Members Found
                        </h4>
                        <p className="mt-1 text-sm text-[#8493A3]">
                            There are currently no staff members assigned to this location.
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default LocationStaff