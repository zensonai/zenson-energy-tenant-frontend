
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useForm from '../../../../hooks/useForm'
import DefaultInput from '../../../../component/Form/DefaultInput'
import Dropdown from '../../../../component/Form/Dropdown'
import TextAreaInput from '../../../../component/Form/TextAreaInput'
import DefaultButton from '../../../../component/Buttons/DefaultButton'
import Toast from '../../../../component/Toast/Toast'
import { fetchUsers } from '../../../../services/superadmin'
import { fetchLocationID, updateLocation } from '../../../../services/location'

const UpdateLocation = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const [users, setUsers] = useState([])

    const { values, setValues, handleChange } = useForm({
        location_name: '',
        location_admin: '',
        phone: '',
        address: '',
        region: '',
        description: '',
        location_url: '',
        status: 'PENDING'
    })

    const fetchlocationAdmins = async () => {
        try {
            const res = await fetchUsers()
            setUsers(res.result.filter(data => data?.roleId?.role === 'LOCATION_ADMIN'))
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message,
            })
        }
    }

    const fetchlocationbyID = async () => {
        try {
            const res = await fetchLocationID(id)

            if (res.success === true) {
                const data = res.result

                setValues({
                    location_name: data.location_name || '',
                    location_admin: data.location_admin?._id || data.location_admin || '',
                    phone: data.phone || '',
                    address: data.address || '',
                    region: data.region || '',
                    description: data.description || '',
                    location_url: data.location_url || '',
                    status: data.status
                })
            }
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message,
            })
        }
    }

    useEffect(() => {
        fetchlocationAdmins()
        fetchlocationbyID()
    }, [id])

    const handleUpdateLocation = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const formData = {
                location_name: values.location_name,
                location_admin: values.location_admin,
                phone: values.phone,
                address: values.address,
                region: values.region,
                description: values.description,
                location_url: values.location_url,
                status: values.status
            }

            const res = await updateLocation(id, formData)

            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message,
                })

                setTimeout(() => {
                    navigate('/dashboard/locations', { replace: true })
                    window.location.reload()
                }, 3000)
            }
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message,
            })
        }
        finally {
            setLoading(false)
        }
    }

    const sectionClass = 'rounded-xl border border-[#DCE3EA] bg-white p-6'
    const headingClass = 'mb-5 text-lg font-semibold text-[#142B3B]'

    const adminOptions = users.map(user => ({
        value: user._id,
        label: user.email,
    }))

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

            <div className={sectionClass}>
                <h1 className="text-2xl font-semibold text-[#142B3B]">
                    Update Location
                </h1>

                <p className="mt-1 text-sm text-[#8493A3]">
                    Update location information and assigned location administrator.
                </p>
            </div>

            <div className={sectionClass}>
                <h2 className={headingClass}>
                    Location Information
                </h2>

                <form onSubmit={handleUpdateLocation} method="post" className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">

                    <DefaultInput
                        label="Location Name"
                        name="location_name"
                        value={values.location_name}
                        placeholder="Location Name"
                        onChange={handleChange}
                        required
                    />

                    <Dropdown
                        label="Location Admin"
                        name="location_admin"
                        value={values.location_admin}
                        onChange={handleChange}
                        options={adminOptions}
                        placeholder="Select Location Admin"
                        required
                    />

                    <DefaultInput
                        label="Location Phone Number"
                        name="phone"
                        value={values.phone}
                        placeholder="Location Phone Number"
                        onChange={handleChange}
                        required
                    />

                    <TextAreaInput
                        label="Location Address"
                        name="address"
                        value={values.address}
                        placeholder="Location Address"
                        onChange={handleChange}
                        required
                    />

                    <DefaultInput
                        label="Location Region"
                        name="region"
                        value={values.region}
                        placeholder="Location Region"
                        onChange={handleChange}
                        required
                    />

                    <div className="sm:col-span-2">
                        <DefaultInput
                            label="Location URL"
                            name="location_url"
                            value={values.location_url}
                            placeholder="Location URL"
                            onChange={handleChange}
                            required
                        />

                        <Dropdown
                            label="Location Status"
                            name="status"
                            value={values.status}
                            onChange={handleChange}
                            options={[
                                { value: 'PENDING', label: 'PENDING' },
                                { value: 'ACTIVE', label: 'ACTIVE' },
                                { value: 'SUSPENDED', label: 'SUSPENDED' },
                                { value: 'LOCKED', label: 'LOCKED' },
                                { value: 'DISABLED', label: 'DISABLED' },
                                { value: 'MAINTENANCE', label: 'MAINTENANCE' },                                
                            ]}
                            placeholder="Select Location Status"
                            required
                        />

                        <TextAreaInput
                            label="Location Description"
                            name="description"
                            value={values.description}
                            placeholder="Location Description"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="flex items-center justify-end border-t border-[#DCE3EA] pt-5 sm:col-span-2">
                        <DefaultButton
                            type="submit"
                            label={loading ? "Updating Location..." : "Update Location"}
                        />
                    </div>

                </form>
            </div>
        </div>
    )
}

export default UpdateLocation
