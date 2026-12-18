import React, { useEffect, useState } from 'react'
import DefaultInput from '../../../component/Form/DefaultInput'
import DateInput from '../../../component/Form/DateInput'
import TextAreaInput from '../../../component/Form/TextAreaInput'
import FileInput from '../../../component/Form/FileInput'
import DefaultButton from '../../../component/Buttons/DefaultButton'
import Dropdown from '../../../component/Form/Dropdown'
import Toast from '../../../component/Toast/Toast'
import { fetchProfile, updateProfile } from '../../../services/profile'
import useForm from '../../../hooks/useForm'

const UpdateProfile = () => {
    const { values, handleChange, setValues } = useForm({
        firstName: '',
        middleName: '',
        lastName: '',
        displayName: '',
        title: '',
        dateOfBirth: '',
        gender: '',
        nic: '',
        passportNumber: '',
        nationality: 'Sri Lankan',
        phone: '',
        alternatePhone: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        postalCode: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        emergencyContactRelationship: '',
        facebook: '',
        bio: '',
        website: '',
        linkedin: '',
        profileImage: null,
    })

    const [profile, setProfile] = useState(null)
    const [imagePreview, setImagePreview] = useState('')
    const [loading, setLoading] = useState(true)
    const [updating, setUpdating] = useState(false)
    const [toast, setToast] = useState(null)

    const genderOptions = [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' },
    ]

    const titleOptions = [
        { value: 'Mr', label: 'Mr' },
        { value: 'Mrs', label: 'Mrs' },
        { value: 'Ms', label: 'Ms' },
        { value: 'Miss', label: 'Miss' },
        { value: 'Dr', label: 'Dr' },
        { value: 'Prof', label: 'Prof' },
        { value: 'Rev', label: 'Rev' },
    ]

    const provinceOptions = [
        { value: 'Western Province', label: 'Western Province' },
        { value: 'Central Province', label: 'Central Province' },
        { value: 'Southern Province', label: 'Southern Province' },
        { value: 'Northern Province', label: 'Northern Province' },
        { value: 'Eastern Province', label: 'Eastern Province' },
        { value: 'North Western Province', label: 'North Western Province' },
        { value: 'North Central Province', label: 'North Central Province' },
        { value: 'Uva Province', label: 'Uva Province' },
        { value: 'Sabaragamuwa Province', label: 'Sabaragamuwa Province' },
    ]

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const res = await fetchProfile()
                const data = res?.result?.profile

                setProfile(data)

                setValues({
                    firstName: data.firstName || '',
                    middleName: data.middleName || '',
                    lastName: data.lastName || '',
                    displayName: data.displayName || '',
                    title: data.title || '',
                    dateOfBirth: data.dateOfBirth
                        ? new Date(data.dateOfBirth).toISOString().split('T')[0]
                        : '',
                    gender: data.gender || '',
                    nic: data.nic || '',
                    passportNumber: data.passportNumber || '',
                    nationality: 'Sri Lankan',
                    phone: data.phone || '',
                    alternatePhone: data.alternatePhone || '',
                    addressLine1: data.addressLine1 || '',
                    addressLine2: data.addressLine2 || '',
                    city: data.city || '',
                    state: data.state || '',
                    postalCode: data.postalCode || '',
                    emergencyContactName: data.emergencyContactName || '',
                    emergencyContactPhone: data.emergencyContactPhone || '',
                    emergencyContactRelationship: data.emergencyContactRelationship || '',
                    facebook: data.facebook || '',
                    bio: data.bio || '',
                    website: data.website || '',
                    linkedin: data.linkedin || '',
                    profileImage: null,
                })
            } catch (error) {
                setToast({
                    success: false,
                    message: error.response?.data?.message || 'Failed to load profile',
                })
            } finally {
                setLoading(false)
            }
        }

        loadProfile()
    }, [])

    const handleImageChange = (e) => {
        const file = e.target.files?.[0] || null

        handleChange({
            target: {
                name: 'profileImage',
                value: file,
            },
        })

        if (file) {
            setImagePreview(URL.createObjectURL(file))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setUpdating(true)

        try {
            const formData = new FormData()

            Object.keys(values).forEach((key) => {
                if (key !== 'profileImage' && values[key] !== null && values[key] !== undefined) {
                    formData.append(key, values[key])
                }
            })

            if (values.profileImage) {
                formData.append('profileImage', values.profileImage)
            }

            const res = await updateProfile(formData)

            setToast({
                success: true,
                message: res.message || 'Profile Updated Successfully',
            })

            const updatedData = await fetchProfile()
            const updatedProfile = updatedData?.result?.profile

            setProfile(updatedProfile)

            setValues({
                firstName: updatedProfile.firstName || '',
                middleName: updatedProfile.middleName || '',
                lastName: updatedProfile.lastName || '',
                displayName: updatedProfile.displayName || '',
                title: updatedProfile.title || '',
                dateOfBirth: updatedProfile.dateOfBirth
                    ? new Date(updatedProfile.dateOfBirth).toISOString().split('T')[0]
                    : '',
                gender: updatedProfile.gender || '',
                nic: updatedProfile.nic || '',
                passportNumber: updatedProfile.passportNumber || '',
                nationality: 'Sri Lankan',
                phone: updatedProfile.phone || '',
                alternatePhone: updatedProfile.alternatePhone || '',
                addressLine1: updatedProfile.addressLine1 || '',
                addressLine2: updatedProfile.addressLine2 || '',
                city: updatedProfile.city || '',
                state: updatedProfile.state || '',
                postalCode: updatedProfile.postalCode || '',
                emergencyContactName: updatedProfile.emergencyContactName || '',
                emergencyContactPhone: updatedProfile.emergencyContactPhone || '',
                emergencyContactRelationship: updatedProfile.emergencyContactRelationship || '',
                facebook: updatedProfile.facebook || '',
                bio: updatedProfile.bio || '',
                website: updatedProfile.website || '',
                linkedin: updatedProfile.linkedin || '',
                profileImage: null,
            })
            setTimeout(() => {
                window.location.reload()
            }, 3000)
        } catch (error) {
            setToast({
                success: false,
                message: error.response?.data?.message || 'Profile Update Failed',
            })
        } finally {
            setUpdating(false)
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center py-10 text-[#8493A3]">
                Loading Profile...
            </div>
        )
    }

    return (
        <div className="w-full space-y-6">
            {toast && (
                <div className="fixed right-8 top-20 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                    <h2 className="mb-6 text-xl font-semibold text-[#142B3B]">
                        Profile Information
                    </h2>

                    <div className="mb-6 flex flex-col items-center gap-5 sm:flex-row">
                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full bg-[#EAF3F5]">
                            {imagePreview ? (
                                <img
                                    src={imagePreview}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : profile?.profileImage ? (
                                <img
                                    src={`${import.meta.env.VITE_APP_API_FILES}/uploads/profile/${profile.profileImage}`}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center text-3xl font-semibold text-[#00A6A6]">
                                    {values.firstName?.charAt(0)?.toUpperCase() || 'U'}
                                </div>
                            )}
                        </div>

                        <div className="w-full">
                            <FileInput
                                label="Profile Image"
                                name="profileImage"
                                onChange={handleImageChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                    <h2 className="mb-6 text-lg font-semibold text-[#142B3B]">
                        Personal Information
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        <DefaultInput
                            label="First Name"
                            name="firstName"
                            value={values.firstName}
                            placeholder="Enter first name"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Middle Name"
                            name="middleName"
                            value={values.middleName}
                            placeholder="Enter middle name"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Last Name"
                            name="lastName"
                            value={values.lastName}
                            placeholder="Enter last name"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Display Name"
                            name="displayName"
                            value={values.displayName}
                            placeholder="Enter display name"
                            onChange={handleChange}
                        />

                        <Dropdown
                            label="Title"
                            name="title"
                            value={values.title}
                            onChange={handleChange}
                            options={titleOptions}
                        />

                        <DateInput
                            label="Date of Birth"
                            name="dateOfBirth"
                            value={values.dateOfBirth}
                            onChange={handleChange}
                        />

                        <Dropdown
                            label="Gender"
                            name="gender"
                            value={values.gender}
                            onChange={handleChange}
                            options={genderOptions}
                        />

                        <DefaultInput
                            label="NIC"
                            name="nic"
                            value={values.nic}
                            placeholder="Enter NIC"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Passport Number"
                            name="passportNumber"
                            value={values.passportNumber}
                            placeholder="Enter passport number"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Nationality"
                            name="nationality"
                            value="Sri Lankan"
                            disabled
                        />
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                    <h2 className="mb-6 text-lg font-semibold text-[#142B3B]">
                        Contact Information
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        <DefaultInput
                            label="Phone"
                            name="phone"
                            value={values.phone}
                            placeholder="Enter phone number"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Alternate Phone"
                            name="alternatePhone"
                            value={values.alternatePhone}
                            placeholder="Enter alternate phone"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Address Line 1"
                            name="addressLine1"
                            value={values.addressLine1}
                            placeholder="Enter address"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Address Line 2"
                            name="addressLine2"
                            value={values.addressLine2}
                            placeholder="Enter address"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="City"
                            name="city"
                            value={values.city}
                            placeholder="Enter city"
                            onChange={handleChange}
                        />

                        <Dropdown
                            label="State / Province"
                            name="state"
                            value={values.state}
                            onChange={handleChange}
                            options={provinceOptions}
                        />

                        <DefaultInput
                            label="Postal Code"
                            name="postalCode"
                            value={values.postalCode}
                            placeholder="Enter postal code"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                    <h2 className="mb-6 text-lg font-semibold text-[#142B3B]">
                        Emergency Contact
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        <DefaultInput
                            label="Contact Name"
                            name="emergencyContactName"
                            value={values.emergencyContactName}
                            placeholder="Enter contact name"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Contact Phone"
                            name="emergencyContactPhone"
                            value={values.emergencyContactPhone}
                            placeholder="Enter contact phone"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Relationship"
                            name="emergencyContactRelationship"
                            value={values.emergencyContactRelationship}
                            placeholder="Enter relationship"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                    <h2 className="mb-6 text-lg font-semibold text-[#142B3B]">
                        Social Information
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <DefaultInput
                            label="Facebook"
                            name="facebook"
                            value={values.facebook}
                            placeholder="Facebook URL"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="LinkedIn"
                            name="linkedin"
                            value={values.linkedin}
                            placeholder="LinkedIn URL"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Website"
                            name="website"
                            value={values.website}
                            placeholder="Website URL"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mt-5">
                        <TextAreaInput
                            label="Bio"
                            name="bio"
                            value={values.bio}
                            placeholder="Write something about yourself..."
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="flex justify-end">
                    <DefaultButton
                        type="submit"
                        label={updating ? 'Updating...' : 'Update Profile'}
                        disabled={updating}
                    />
                </div>

            </form>
        </div>
    )
}

export default UpdateProfile