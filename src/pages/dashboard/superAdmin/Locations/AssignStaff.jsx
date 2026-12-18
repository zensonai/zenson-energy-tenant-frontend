import React, { useEffect, useState } from 'react'
import { fetchUsers } from '../../../../services/superadmin'
import { assignStaff, fetchLocations, removeStaff } from '../../../../services/location'
import useForm from '../../../../hooks/useForm'
import Dropdown from '../../../../component/Form/Dropdown'
import DefaultButton from '../../../../component/Buttons/DefaultButton'
import Toast from '../../../../component/Toast/Toast'
import { useNavigate } from 'react-router-dom'

const AssignStaff = () => {
    const [assignLoading, setAssignLoading] = useState(false)
    const [removeLoading, setRemoveLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const [user, setUsers] = useState([])
    const [locations, setLocations] = useState([])

    const navigate = useNavigate()

    const fetchlocationstaff = async () => {
        try {
            const res = await fetchUsers()
            setUsers(res.result.filter(data => data?.roleId?.role === 'LOCATION_STAFF'))
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message,
            })
        }
    }

    const fetchlocations = async () => {
        try {
            const res = await fetchLocations()
            setLocations(res.result)
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message,
            })
        }
    }

    useEffect(() => {
        fetchlocationstaff()
        fetchlocations()
    }, [])

    const { values: assignValues, handleChange: handleAssignChange } = useForm({
        id: '',
        email: '',
    })

    const { values: removeValues, handleChange: handleRemoveChange } = useForm({
        id: '',
        email: '',
    })

    const headleAssignStaff = async (e) => {
        e.preventDefault()
        setAssignLoading(true)

        try {
            const res = await assignStaff(assignValues.id, assignValues.email)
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
            setAssignLoading(false)
        }
    }

    const headleremoveStaff = async (e) => {
        e.preventDefault()
        setRemoveLoading(true)

        try {
            const res = await removeStaff(removeValues.id, removeValues.email)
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
            setRemoveLoading(false)
        }
    }

    const sectionClass = 'rounded-xl border border-[#DCE3EA] bg-white p-6'
    const headingClass = 'mb-5 text-lg font-semibold text-[#142B3B]'

    const locationOptions = locations.map(location => ({
        value: location._id,
        label: location.location_name,
    }))

    const staffOptions = user.map(staff => ({
        value: staff.email,
        label: staff.email,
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
                    Manage Location Staff
                </h1>

                <p className="mt-1 text-sm text-[#8493A3]">
                    Assign staff members to locations or remove their existing assignments.
                </p>
            </div>

            <div className={sectionClass}>
                <h2 className={headingClass}>
                    Assign Staff
                </h2>

                <form onSubmit={headleAssignStaff} method="post">
                    <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                        <Dropdown
                            label="Select Location"
                            name="id"
                            value={assignValues.id}
                            onChange={handleAssignChange}
                            options={locationOptions}
                            required
                        />

                        <Dropdown
                            label="Select Staff to Assign"
                            name="email"
                            value={assignValues.email}
                            onChange={handleAssignChange}
                            options={staffOptions}
                            required
                        />
                    </div>

                    <div className="flex items-center justify-end border-t border-[#DCE3EA] pt-5">
                        <DefaultButton
                            type="submit"
                            label={assignLoading ? "Staff Assinging..." : "Assign Staff"}
                        />
                    </div>
                </form>
            </div>

            <div className={sectionClass}>
                <h2 className={headingClass}>
                    Remove Staff
                </h2>

                <form onSubmit={headleremoveStaff} method="post">
                    <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                        <Dropdown
                            label="Select Location"
                            name="id"
                            value={removeValues.id}
                            onChange={handleRemoveChange}
                            options={locationOptions}
                            required
                        />

                        <Dropdown
                            label="Select Staff to Remove"
                            name="email"
                            value={removeValues.email}
                            onChange={handleRemoveChange}
                            options={staffOptions}
                            required
                        />
                    </div>

                    <div className="flex items-center justify-end border-t border-[#DCE3EA] pt-5">
                        <DefaultButton
                            type="submit"
                            label={removeLoading ? "Staff Removing..." : "Remove Staff"}
                        />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AssignStaff