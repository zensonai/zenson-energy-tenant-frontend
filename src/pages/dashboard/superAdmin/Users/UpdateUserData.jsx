import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchRoles, fetchUserID, updateUserRole, updateUserState } from '../../../../services/superadmin'
import useForm from '../../../../hooks/useForm'
import Dropdown from '../../../../component/Form/Dropdown'
import DefaultButton from '../../../../component/Buttons/DefaultButton'
import Toast from '../../../../component/Toast/Toast'

const UpdateUserData = () => {
    const { id } = useParams()
    const [loading, setLoading] = useState(false)
    const [loadingRole, setLoadingRole] = useState(false)
    const [loadingStatus, setLoadingStatus] = useState(false)
    const [loadingRoles, setLoadingRoles] = useState(false)

    const [toast, setToast] = useState(null)
    const [user, setUser] = useState('')
    const [roles, setRoles] = useState([])
    const [error, setError] = useState('')

    const fetchuser = async () => {
        try {
            setLoading(true)
            setError('')
            const res = await fetchUserID(id)
            setUser(res.result[0])
        }
        catch (err) {
            setError(err.response?.data?.message || 'Failed to load user details')
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchuser()
    }, [id])

    const fetchroles = async () => {
        try {
            setLoadingRoles(true)
            const res = await fetchRoles()
            setRoles(res.result || [])
        }
        catch (err) {
            setError(err.response?.data?.message || 'Failed to load roles')
        }
        finally {
            setLoadingRoles(false)
        }
    }

    useEffect(() => {
        fetchroles()
    }, [])

    const { values, handleChange } = useForm({
        role: '',
    })

    const headleUpdateRole = async (e) => {
        e.preventDefault()
        setLoadingRole(true)
        setToast(null)

        try {
            const res = await updateUserRole(id, values)

            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message
                })

                setTimeout(() => {
                    window.location.reload()
                }, 3000)
            }
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message || 'Failed to update user role'
            })
        }
        finally {
            setLoadingRole(false)
        }
    }

    const headleUpdateStatus = async (e) => {
        e.preventDefault()
        setLoadingStatus(true)
        setToast(null)

        try {
            const res = await updateUserState(id)

            setToast({
                success: true,
                message: res.message
            })

            setTimeout(() => {
                window.location.reload()
            }, 3000)
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message || 'Failed to update user status'
            })
        }
        finally {
            setLoadingStatus(false)
        }
    }

    const formatDate = (date) => {
        if (!date) return 'Not provided'

        return new Date(date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
    }

    if (loading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-[#DCE3EA] bg-white">
                <div className="flex flex-col items-center gap-3">
                    <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#DCE3EA] border-t-[#008C8C]"></div>
                    <p className="text-sm font-medium text-[#8493A3]">
                        Loading user information...
                    </p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-white p-6">
                <p className="text-sm font-medium text-red-600">{error}</p>
                <button
                    onClick={() => {
                        fetchuser()
                        fetchroles()
                    }}
                    className="mt-4 rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#008C8C]"
                >
                    Try Again
                </button>
            </div>
        )
    }

    return (
        <div className="w-full space-y-5">

            {toast && (
                <div className="fixed right-8 top-20 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-sm">

                <div className="border-b border-[#DCE3EA] bg-[#F7F9FC] px-5 py-4 sm:px-6">
                    <h2 className="text-base font-bold text-[#142B3B]">
                        User Information
                    </h2>
                    <p className="mt-1 text-xs text-[#8493A3]">
                        View the selected user's account details
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">

                    <div>
                        <p className="text-xs font-semibold text-[#8493A3]">Full Name</p>
                        <p className="mt-1 text-sm font-semibold text-[#142B3B]">
                            {[
                                user?.firstName,
                                user?.middleName,
                                user?.lastName
                            ].filter(Boolean).join(' ') || user?.name || 'Not provided'}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-[#8493A3]">Email Address</p>
                        <p className="mt-1 break-all text-sm font-semibold text-[#142B3B]">
                            {user?.email || 'Not provided'}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-[#8493A3]">Username</p>
                        <p className="mt-1 text-sm font-semibold text-[#142B3B]">
                            {user?.username || 'Not provided'}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-[#8493A3]">Phone Number</p>
                        <p className="mt-1 text-sm font-semibold text-[#142B3B]">
                            {user?.phone || user?.phoneNumber || 'Not provided'}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-[#8493A3]">Current Role</p>
                        <p className="mt-1 inline-flex rounded-full bg-[#EAF3F5] px-3 py-1 text-xs font-bold text-[#008C8C]">
                            {user?.roleId?.role || 'Not assigned'}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-[#8493A3]">Account Status</p>
                        <p className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-bold ${user?.accountStatus === 'ACTIVE'
                            ? 'bg-[#EAF3F5] text-[#008C8C]'
                            : 'bg-red-50 text-red-700'
                            }`}>
                            {user?.accountStatus || 'Not provided'}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-[#8493A3]">Email Verified</p>
                        <p className="mt-1 text-sm font-semibold text-[#142B3B]">
                            {user?.emailVerified ? 'Verified' : 'Not verified'}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-[#8493A3]">Created At</p>
                        <p className="mt-1 text-sm font-semibold text-[#142B3B]">
                            {formatDate(user?.createdAt)}
                        </p>
                    </div>

                </div>
            </div>

            {
                user?.roleId?.role === 'SUPER_ADMIN' ?
                    <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-5">
                        <h3 className="text-base font-bold text-[#142B3B]">
                            Account Protected
                        </h3>
                        <p className="mt-1 text-sm text-[#526273]">
                            SUPER_ADMIN accounts cannot have their role updated or account status changed.
                        </p>
                    </div>
                    :
                    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

                        <div className="rounded-xl border border-[#DCE3EA] bg-white p-5 shadow-sm sm:p-6">

                            <div className="mb-5 border-b border-[#DCE3EA] pb-4">
                                <h3 className="text-base font-bold text-[#142B3B]">
                                    Update User Role
                                </h3>
                                <p className="mt-1 text-xs text-[#8493A3]">
                                    Change the role assigned to this user
                                </p>
                            </div>

                            <form onSubmit={headleUpdateRole}>

                                <Dropdown
                                    label="Select User Role"
                                    name="role"
                                    value={values.role}
                                    onChange={handleChange}
                                    required={true}
                                    options={roles
                                        .filter(role => role.role !== 'SUPER_ADMIN')
                                        .map(role => ({
                                            value: role._id,
                                            label: role.role
                                        }))
                                    }
                                />

                                <DefaultButton
                                    type="submit"
                                    label={loadingRole ? 'Updating Role...' : 'Update User Role'}
                                />

                            </form>
                        </div>

                        <div className="rounded-xl border border-[#DCE3EA] bg-white p-5 shadow-sm sm:p-6">

                            <div className="mb-5 border-b border-[#DCE3EA] pb-4">
                                <h3 className="text-base font-bold text-[#142B3B]">
                                    Update Account Status
                                </h3>
                                <p className="mt-1 text-xs text-[#8493A3]">
                                    Change the current account status
                                </p>
                            </div>

                            <div className="mb-5">
                                <p className="text-xs font-semibold text-[#8493A3]">
                                    Current Account Status
                                </p>

                                <p className="mt-2 text-sm font-bold text-[#142B3B]">
                                    {user?.accountStatus || 'Not provided'}
                                </p>
                            </div>

                            <form onSubmit={headleUpdateStatus}>
                                <DefaultButton
                                    type="submit"
                                    label={loadingStatus ? 'Updating Status...' : user?.accountStatus === 'ACTIVE'
                                        ? 'Deactivate User Account'
                                        : 'Activate User Account'
                                    }
                                />

                            </form>
                        </div>

                    </div>
            }

        </div>
    )
}

export default UpdateUserData