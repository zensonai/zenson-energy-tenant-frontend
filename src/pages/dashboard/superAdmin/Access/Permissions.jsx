import React, { useEffect, useState } from 'react'
import {
    fetchPermissions,
    removePolicyFromPermission
} from '../../../../services/superadmin'
import {
    FiUsers,
    FiShield,
    FiRefreshCw,
    FiFileText,
    FiX,
} from 'react-icons/fi'

const Permissions = () => {
    const [permission, setPermission] = useState([])
    const [loading, setLoading] = useState(true)
    const [removingPolicy, setRemovingPolicy] = useState(null)

    const loadPermissions = async () => {
        setLoading(true)

        try {
            const res = await fetchPermissions()
            setPermission(Array.isArray(res?.result) ? res.result : [])
        }
        catch (err) {
            console.error(err)
            setPermission([])
        }
        finally {
            setLoading(false)
        }
    }

    const handleRemovePolicy = async (permissionID, policyID, policyName) => {
        const confirmed = window.confirm(
            `Are you sure you want to remove "${policyName}" from this permission?`
        )

        if (!confirmed) return

        const removingID = `${permissionID}-${policyID}`

        setRemovingPolicy(removingID)

        try {
            const res = await removePolicyFromPermission(
                permissionID,
                policyID
            )

            window.alert(res?.message || 'Policy removed successfully.')

            await loadPermissions()
        }
        catch (err) {
            const message = err.response?.data?.message

            window.alert(
                Array.isArray(message)
                    ? message.join(', ')
                    : message || 'Failed to remove policy.'
            )
        }
        finally {
            setRemovingPolicy(null)
        }
    }

    useEffect(() => {
        loadPermissions()
    }, [])

    return (
        <div className="w-full space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-xl font-bold text-[#142B3B]">
                        Permissions Management
                    </h2>

                    <p className="mt-1 text-sm text-[#8493A3]">
                        View and manage the Permissions available within UGRS.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={loadPermissions}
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
                                Total Permissions
                            </p>

                            <h3 className="mt-2 text-2xl font-bold text-[#142B3B]">
                                {permission.length}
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
                                System Permissions
                            </h3>

                            <p className="mt-1 text-xs text-[#8493A3]">
                                All registered permissions in the system.
                            </p>
                        </div>

                        <span className="rounded-full bg-[#EAF3F5] px-3 py-1 text-xs font-semibold text-[#142B3B]">
                            {permission.length} Permissions
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#DCE3EA] border-t-[#00A6A6]" />
                    </div>
                ) : permission.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                        <FiUsers size={36} className="text-[#00A6A6]" />

                        <h3 className="mt-4 font-semibold text-[#142B3B]">
                            No Permissions Found
                        </h3>

                        <p className="mt-1 text-sm text-[#8493A3]">
                            There are currently no permissions available.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
                        {permission.map((data, index) => {
                            const policies = Array.isArray(data.policyids)
                                ? data.policyids
                                : []

                            return (
                                <div
                                    className="group rounded-xl border border-[#DCE3EA] bg-white p-5 transition-all duration-200 hover:border-[#00A6A6]/40 hover:bg-[#F7F9FC]"
                                    key={data._id || index}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6] transition group-hover:bg-white">
                                            <FiShield size={21} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h4 className="break-words text-sm font-bold text-[#142B3B]">
                                                {data.name || 'Unnamed Permission'}
                                            </h4>

                                            <p className="mt-1 text-xs text-[#8493A3]">
                                                System Permission
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between border-t border-[#DCE3EA] pt-3">
                                        <span className="text-xs text-[#8493A3]">
                                            Permission #{index + 1}
                                        </span>

                                        <span className="rounded-full bg-[#EAF3F5] px-3 py-1 text-xs font-semibold text-[#008C8C]">
                                            Registered
                                        </span>
                                    </div>

                                    <div className="mt-4">
                                        <div className="mb-3 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <FiFileText
                                                    className="text-[#00A6A6]"
                                                    size={16}
                                                />

                                                <h4 className="text-sm font-semibold text-[#142B3B]">
                                                    Policies
                                                </h4>
                                            </div>

                                            <span className="rounded-full bg-[#EAF3F5] px-2.5 py-1 text-xs font-semibold text-[#142B3B]">
                                                {policies.length}
                                            </span>
                                        </div>

                                        {policies.length === 0 ? (
                                            <p className="rounded-lg border border-dashed border-[#DCE3EA] px-3 py-4 text-center text-xs text-[#8493A3]">
                                                No policies assigned to this permission.
                                            </p>
                                        ) : (
                                            <div className="space-y-2">
                                                {policies.map((policy, policyIndex) => {
                                                    const policyID = policy?._id
                                                    const removingID = `${data._id}-${policyID}`
                                                    const isRemoving = removingPolicy === removingID

                                                    return (
                                                        <div
                                                            key={policyID || policyIndex}
                                                            className="flex items-center justify-between gap-2 rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] px-3 py-2.5"
                                                        >
                                                            <div className="flex min-w-0 items-center gap-2">
                                                                <FiFileText
                                                                    size={14}
                                                                    className="shrink-0 text-[#00A6A6]"
                                                                />

                                                                <span className="break-words text-xs font-medium text-[#263445]">
                                                                    {policy?.name || 'Unnamed Policy'}
                                                                </span>
                                                            </div>

                                                            <button
                                                                type="button"
                                                                disabled={!policyID || isRemoving || removingPolicy !== null}
                                                                onClick={() => handleRemovePolicy(
                                                                    data._id,
                                                                    policyID,
                                                                    policy?.name || 'Unnamed Policy'
                                                                )}
                                                                title="Remove policy"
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

export default Permissions