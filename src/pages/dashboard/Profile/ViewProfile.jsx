import React, { useEffect, useState } from 'react'
import { fetchProfile } from '../../../services/profile'
import { useAuth } from '../../../context/AuthContext'
import UpdateProfile from './UpdateProfile'



const ViewProfile = () => {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const { auth } = useAuth()

    const loadProfile = async () => {
        try {
            setLoading(true)

            const data = await fetchProfile()
            const profileData = data?.result?.profile

            if (!profileData) {
                setError('Profile data not found')
                return
            }

            setProfile(profileData)
            setError('')
        } catch (error) {
            setError(
                error.response?.data?.message || 'Failed to load profile'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadProfile()
    }, [])

    if (loading) {
        return (
            <div className="flex justify-center py-10 text-[#8493A3]">
                Loading profile...
            </div>
        )
    }

    if (error) {
        return (
            <div className="rounded-lg bg-red-50 p-4 text-red-600">
                {error}
            </div>
        )
    }

    if (!profile) {
        return (
            <div className="rounded-lg bg-[#EAF3F5] p-4 text-[#263445]">
                Profile not found
            </div>
        )
    }

    const sections = [
        {
            title: 'Personal Information',
            fields: [
                ['First Name', profile.firstName],
                ['Middle Name', profile.middleName],
                ['Last Name', profile.lastName],
                ['Display Name', profile.displayName],
                ['Title', profile.title],
                [
                    'Date of Birth',
                    profile.dateOfBirth
                        ? new Date(profile.dateOfBirth).toLocaleDateString()
                        : null,
                ],
                ['Gender', profile.gender],
                ['NIC', profile.nic],
                ['Passport Number', profile.passportNumber],
                ['Nationality', profile.nationality],
            ],
        },
        {
            title: 'Contact Information',
            fields: [
                ['Email', auth?.user?.email],
                ['Phone', profile.phone],
                ['Alternate Phone', profile.alternatePhone],
                ['Address Line 1', profile.addressLine1],
                ['Address Line 2', profile.addressLine2],
                ['City', profile.city],
                ['State', profile.state],
                ['Postal Code', profile.postalCode],
            ],
        },
        {
            title: 'Emergency Contact',
            fields: [
                ['Contact Name', profile.emergencyContactName],
                ['Contact Phone', profile.emergencyContactPhone],
                ['Relationship', profile.emergencyContactRelationship],
            ],
        },
        {
            title: 'Social Information',
            fields: [
                ['Facebook', profile.facebook],
                ['LinkedIn', profile.linkedin],
                ['Website', profile.website],
                ['Bio', profile.bio],
            ],
        },
    ]

    return (
        <div className="w-full space-y-6">
            <div className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                <div className="flex flex-col items-center gap-4 sm:flex-row">
                    <div className="h-24 w-24 overflow-hidden rounded-full bg-[#EAF3F5]">
                        <div className="h-24 w-24 overflow-hidden rounded-full bg-[#EAF3F5]">
                            <img
                                src={`${import.meta.env.VITE_APP_API_FILES}/uploads/profile/${profile.profileImage}`}
                                alt="Profile"
                                className="h-full w-full object-cover"
                            />

                            {!profile.profileImage && (
                                <div className="flex h-full w-full items-center justify-center text-3xl font-semibold text-[#00A6A6]">
                                    {profile.firstName?.charAt(0)?.toUpperCase() || 'U'}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="text-center sm:text-left">

                        <h1 className="text-2xl font-semibold text-[#142B3B]">
                            {profile.displayName ||
                                `${profile.firstName || ''} ${profile.lastName || ''}`.trim() ||
                                'Your Profile'}
                        </h1>

                        <p className="mt-1 text-sm text-[#8493A3]">
                            {auth?.user?.email || 'Email not available'}
                        </p>
                    </div>
                </div>
            </div>

            {sections.map((section, index) => {
                return (
                    <div
                        key={index}
                        className="rounded-xl border border-[#DCE3EA] bg-white p-6"
                    >
                        <h2 className="mb-5 text-lg font-semibold text-[#142B3B]">
                            {section.title}
                        </h2>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {section.fields.map((field, fieldIndex) => {
                                return (
                                    <div key={fieldIndex} className="min-w-0">
                                        <p className="mb-1 text-sm text-[#8493A3]">
                                            {field[0]}
                                        </p>

                                        <p className="break-words whitespace-pre-wrap text-sm font-medium text-[#263445]">
                                            {field[1] !== null &&
                                                field[1] !== undefined &&
                                                field[1] !== ''
                                                ? field[1]
                                                : 'Not provided'}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )
            })}

            <div className="w-full">
                <UpdateProfile
                    profileData={profile}
                    onProfileUpdated={loadProfile}
                />
            </div>
        </div>
    )
}

export default ViewProfile