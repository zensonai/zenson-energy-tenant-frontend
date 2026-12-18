import React, { useEffect, useState } from 'react'
import {
    fetchRoles,
    removePermissionFromRole
} from '../../../../services/superadmin'
import {
    FiUsers,
    FiShield,
    FiRefreshCw,
    FiKey,
    FiX,
} from 'react-icons/fi'

const Roles = () => {
    const [roles, setRoles] = useState([])
    const [loading, setLoading] = useState(true)
    const [removingPermission, setRemovingPermission] = useState(null)

    const loadRoles = async () => {
        setLoading(true)

        try {
            const res = await fetchRoles()
            setRoles(Array.isArray(res?.result) ? res.result : [])
        }
        catch (err) {
            console.error(err)
            setRoles([])
        }
        finally {
            setLoading(false)
        }
    }

    const handleRemovePermission = async (roleID, permissionID, permissionName) => {
        const confirmed = window.confirm(
            `Are you sure you want to remove "${permissionName}" from this role?`
        )

        if (!confirmed) return

        const removingID = `${roleID}-${permissionID}`

        setRemovingPermission(removingID)

        try {
            const res = await removePermissionFromRole(
                roleID,
                permissionID
            )

            window.alert(res?.message || 'Permission removed successfully.')

            await loadRoles()
        }
        catch (err) {
            const message = err.response?.data?.message

            window.alert(
                Array.isArray(message)
                    ? message.join(', ')
                    : message || 'Failed to remove permission.'
            )
        }
        finally {
            setRemovingPermission(null)
        }
    }

    useEffect(() => {
        loadRoles()
    }, [])

    return (
        <div className="w-full space-y-6">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-xl font-bold text-[#142B3B]">
                        Roles Management
                    </h2>

                    <p className="mt-1 text-sm text-[#8493A3]">
                        View and manage the roles available within UGRS.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={loadRoles}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#DCE3EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#142B3B] transition hover:bg-[#EAF3F5] disabled:opacity-50"
                >
                    <FiRefreshCw
                        className={loading ? 'animate-spin' : ''}
                        size={16}
                    />
                    Refresh
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-[#8493A3]">
                                Total Roles
                            </p>

                            <h3 className="mt-2 text-2xl font-bold text-[#142B3B]">
                                {roles.length}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-[#EAF3F5] p-3 text-[#00A6A6]">
                            <FiUsers size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-[#8493A3]">
                                Access Control
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-[#142B3B]">
                                Role Based
                            </h3>
                        </div>

                        <div className="rounded-lg bg-[#EAF3F5] p-3 text-[#00A6A6]">
                            <FiShield size={22} />
                        </div>
                    </div>
                </div>

            </div>

            <div className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white">

                <div className="border-b border-[#DCE3EA] bg-[#F7F9FC] px-5 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold text-[#142B3B]">
                                System Roles
                            </h3>

                            <p className="mt-1 text-xs text-[#8493A3]">
                                All registered roles and their assigned permissions.
                            </p>
                        </div>

                        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#142B3B]">
                            {roles.length} Roles
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#DCE3EA] border-t-[#00A6A6]" />
                    </div>
                ) : roles.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                        <FiUsers size={36} className="text-[#00A6A6]" />

                        <h3 className="mt-4 font-semibold text-[#142B3B]">
                            No Roles Found
                        </h3>

                        <p className="mt-1 text-sm text-[#8493A3]">
                            There are currently no roles available.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
                        {roles.map((role, index) => {
                            const permissions = Array.isArray(role.permissions)
                                ? role.permissions
                                : []

                            return (
                                <div
                                    className="group rounded-xl border border-[#DCE3EA] bg-white p-5 transition-all duration-200 hover:border-[#00A6A6]/40 hover:bg-[#F7F9FC]"
                                    key={role._id || index}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6] transition group-hover:bg-white">
                                            <FiShield size={21} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h4 className="break-words text-sm font-bold text-[#142B3B]">
                                                {role.role || 'Unnamed Role'}
                                            </h4>

                                            <p className="mt-1 text-xs text-[#8493A3]">
                                                System Role
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between border-t border-[#DCE3EA] pt-3">
                                        <span className="text-xs text-[#8493A3]">
                                            Role #{index + 1}
                                        </span>

                                        <span className="rounded-full bg-[#EAF3F5] px-3 py-1 text-xs font-semibold text-[#008C8C]">
                                            Registered
                                        </span>
                                    </div>

                                    <div className="mt-4">
                                        <div className="mb-3 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <FiKey
                                                    className="text-[#00A6A6]"
                                                    size={16}
                                                />

                                                <h4 className="text-sm font-semibold text-[#142B3B]">
                                                    Permissions
                                                </h4>
                                            </div>

                                            <span className="rounded-full bg-[#EAF3F5] px-2.5 py-1 text-xs font-semibold text-[#142B3B]">
                                                {permissions.length}
                                            </span>
                                        </div>

                                        {permissions.length === 0 ? (
                                            <p className="rounded-lg border border-dashed border-[#DCE3EA] px-3 py-4 text-center text-xs text-[#8493A3]">
                                                No permissions assigned to this role.
                                            </p>
                                        ) : (
                                            <div className="space-y-2">
                                                {permissions.map((permission, permissionIndex) => {
                                                    const permissionID = permission?._id
                                                    const removingID = `${role._id}-${permissionID}`
                                                    const isRemoving = removingPermission === removingID

                                                    return (
                                                        <div
                                                            key={permissionID || permissionIndex}
                                                            className="flex items-center justify-between gap-2 rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] px-3 py-2.5"
                                                        >
                                                            <div className="flex min-w-0 items-center gap-2">
                                                                <FiShield
                                                                    size={14}
                                                                    className="shrink-0 text-[#00A6A6]"
                                                                />

                                                                <span className="break-words text-xs font-medium text-[#263445]">
                                                                    {permission?.name || 'Unnamed Permission'}
                                                                </span>
                                                            </div>

                                                            <button
                                                                type="button"
                                                                disabled={
                                                                    !permissionID ||
                                                                    isRemoving ||
                                                                    removingPermission !== null
                                                                }
                                                                onClick={() => handleRemovePermission(
                                                                    role._id,
                                                                    permissionID,
                                                                    permission?.name || 'Unnamed Permission'
                                                                )}
                                                                title="Remove permission"
                                                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#142B3B] transition hover:bg-red-100 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                                                            >
                                                                {isRemoving ? (
                                                                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#DCE3EA] border-t-[#00A6A6]" />
                                                                ) : (
                                                                    <FiX size={17} />
                                                                )}
                                                            </button>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Roles