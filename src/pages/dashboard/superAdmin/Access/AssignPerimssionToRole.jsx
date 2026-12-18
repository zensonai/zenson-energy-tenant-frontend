import React, { useEffect, useState } from 'react'
import useForm from '../../../../hooks/useForm'
import DefaultButton from '../../../../component/Buttons/DefaultButton'
import Dropdown from '../../../../component/Form/Dropdown'
import Toast from '../../../../component/Toast/Toast'
import {
    fetchRoles,
    fetchPermissions,
    assignPermissiontoRole
} from '../../../../services/superadmin'

const AssignPerimssionToRole = () => {
    const [roles, setRoles] = useState([])
    const [permissions, setPermissions] = useState([])
    const [loadingData, setLoadingData] = useState(true)
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    const { values, handleChange, setValues } = useForm({
        roleID: '',
        permissionID: '',
    })

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoadingData(true)

                const [roleResponse, permissionResponse] = await Promise.all([
                    fetchRoles(),
                    fetchPermissions()
                ])

                setRoles(roleResponse?.result || [])
                setPermissions(permissionResponse?.result || [])

            } catch (err) {
                const message = err.response?.data?.message

                setToast({
                    success: false,
                    message: Array.isArray(message)
                        ? message.join(', ')
                        : message || 'Failed to fetch roles and permissions.',
                })
            } finally {
                setLoadingData(false)
            }
        }

        loadData()
    }, [])

    const roleOptions = roles.map(role => ({
        value: role._id,
        label: role.role,
    }))

    const permissionOptions = permissions.map(permission => ({
        value: permission._id,
        label: permission.name,
    }))

    const selectedRole = roles.find(
        role => role._id === values.roleID
    )

    const selectedPermission = permissions.find(
        permission => permission._id === values.permissionID
    )

    const handleReset = () => {
        setValues({
            roleID: '',
            permissionID: '',
        })
        setToast(null)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (loading) return

        setToast(null)

        if (!values.roleID) {
            setToast({
                success: false,
                message: 'Please select a role.',
            })
            return
        }

        if (!values.permissionID) {
            setToast({
                success: false,
                message: 'Please select a permission.',
            })
            return
        }

        try {
            setLoading(true)

            const response = await assignPermissiontoRole(
                values.roleID,
                values.permissionID
            )

            setToast({
                success: true,
                message: response?.message || 'Permission assigned to role successfully.',
            })

            setValues({
                roleID: '',
                permissionID: '',
            })

            setTimeout(() => {
                window.location.reload()
            }, 3000)

        } catch (err) {
            const message = err.response?.data?.message

            setToast({
                success: false,
                message: Array.isArray(message)
                    ? message.join(', ')
                    : message || 'Failed to assign permission to role.',
            })
        } finally {
            setLoading(false)
        }
    }

    const sectionClass =
        'rounded-xl border border-[#DCE3EA] bg-white p-6'

    const headingClass =
        'mb-5 text-lg font-semibold text-[#142B3B]'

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
                    Assign Permission to Role
                </h1>

                <p className="mt-1 text-sm text-[#8493A3]">
                    Assign an existing permission to a selected role.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-6">

                <div className={sectionClass}>
                    <h2 className={headingClass}>
                        Permission Assignment
                    </h2>

                    <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">

                        <Dropdown
                            label="Role"
                            name="roleID"
                            value={values.roleID}
                            onChange={handleChange}
                            options={roleOptions}
                            required
                        />

                        <Dropdown
                            label="Permission"
                            name="permissionID"
                            value={values.permissionID}
                            onChange={handleChange}
                            options={permissionOptions}
                            required
                        />

                    </div>

                    {loadingData && (
                        <p className="text-sm text-[#8493A3]">
                            Loading roles and permissions...
                        </p>
                    )}
                </div>

                <div className={sectionClass}>
                    <h2 className={headingClass}>
                        Assignment Summary
                    </h2>

                    <div className="space-y-4">

                        <div className="flex flex-col gap-1 border-b border-[#DCE3EA] pb-4">
                            <span className="text-xs font-semibold text-[#8493A3]">
                                Selected Role
                            </span>

                            <span className="text-sm font-medium text-[#263445]">
                                {selectedRole?.role || 'Not selected'}
                            </span>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-[#8493A3]">
                                Selected Permission
                            </span>

                            <span className="text-sm font-medium text-[#263445]">
                                {selectedPermission?.name || 'Not selected'}
                            </span>
                        </div>

                    </div>
                </div>

                <div className="flex flex-col-reverse justify-end gap-3 rounded-xl border border-[#DCE3EA] bg-white p-6 sm:flex-row">

                    <DefaultButton
                        type="button"
                        label="Reset"
                        onClick={handleReset}
                        disabled={loading}
                    />

                    <DefaultButton
                        type="submit"
                        label={loading ? 'Assigning Permission...' : 'Assign Permission'}
                        disabled={
                            loading ||
                            loadingData ||
                            !values.roleID ||
                            !values.permissionID
                        }
                        loading={loading}
                    />

                </div>

            </form>
        </div>
    )
}

export default AssignPerimssionToRole