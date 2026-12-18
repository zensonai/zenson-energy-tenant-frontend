import React, { useEffect, useState } from 'react'
import { fetchPolicies } from '../../../../services/superadmin'
import {
    FiShield,
    FiRefreshCw,
    FiFileText,
    FiCalendar,
    FiUser,
    FiLayers,
} from 'react-icons/fi'

const Policies = () => {
    const [policies, setPolicies] = useState([])
    const [loading, setLoading] = useState(true)

    const loadPolicies = async () => {
        setLoading(true)

        try {
            const res = await fetchPolicies()
            setPolicies(Array.isArray(res?.result) ? res.result : [])
        } catch (err) {
            console.error(err)
            setPolicies([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadPolicies()
    }, [])

    const formatDate = (date) => {
        if (!date) return 'Not specified'

        return new Date(date).toLocaleDateString()
    }

    return (
        <div className="w-full space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-xl font-bold text-[#142B3B]">
                        Policies Management
                    </h2>

                    <p className="mt-1 text-sm text-[#8493A3]">
                        View and manage the policies configured within UGRS.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={loadPolicies}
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
                                Total Policies
                            </p>

                            <h3 className="mt-2 text-2xl font-bold text-[#142B3B]">
                                {policies.length}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-[#EAF3F5] p-3 text-[#00A6A6]">
                            <FiFileText size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-[#8493A3]">
                                Policy Access
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-[#142B3B]">
                                Attribute Based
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
                                System Policies
                            </h3>

                            <p className="mt-1 text-xs text-[#8493A3]">
                                All registered policies in the system.
                            </p>
                        </div>

                        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#142B3B]">
                            {policies.length} Policies
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#DCE3EA] border-t-[#00A6A6]" />
                    </div>
                ) : policies.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                        <FiFileText size={36} className="text-[#00A6A6]" />

                        <h3 className="mt-4 font-semibold text-[#142B3B]">
                            No Policies Found
                        </h3>

                        <p className="mt-1 text-sm text-[#8493A3]">
                            There are currently no policies available.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
                        {policies.map((policy, index) => (
                            <div
                                key={policy._id || index}
                                className="group rounded-xl border border-[#DCE3EA] bg-white p-5 transition-all duration-200 hover:border-[#00A6A6]/40 hover:bg-[#F7F9FC]"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6] transition group-hover:bg-white">
                                        <FiShield size={21} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h4 className="break-words text-sm font-bold text-[#142B3B]">
                                            {policy.name || 'Unnamed Policy'}
                                        </h4>

                                        <p className="mt-1 text-xs text-[#8493A3]">
                                            Policy #{index + 1}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 space-y-3 border-t border-[#DCE3EA] pt-4">
                                    <div className="flex items-center gap-2">
                                        <FiLayers
                                            size={15}
                                            className="shrink-0 text-[#00A6A6]"
                                        />

                                        <span className="text-xs text-[#8493A3]">
                                            Resource:
                                        </span>

                                        <span className="ml-auto break-words text-right text-xs font-semibold text-[#263445]">
                                            {policy.resourceType || 'Not specified'}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <FiShield
                                            size={15}
                                            className="shrink-0 text-[#00A6A6]"
                                        />

                                        <span className="text-xs text-[#8493A3]">
                                            Effect:
                                        </span>

                                        <span className="ml-auto rounded-full bg-[#EAF3F5] px-2.5 py-1 text-xs font-semibold text-[#008C8C]">
                                            {policy.effect || 'Not specified'}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <FiLayers
                                            size={15}
                                            className="shrink-0 text-[#00A6A6]"
                                        />

                                        <span className="text-xs text-[#8493A3]">
                                            Scope:
                                        </span>

                                        <span className="ml-auto break-words text-right text-xs font-semibold text-[#263445]">
                                            {policy.scopeType || 'Not specified'}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <FiCalendar
                                            size={15}
                                            className="shrink-0 text-[#00A6A6]"
                                        />

                                        <span className="text-xs text-[#8493A3]">
                                            Valid From:
                                        </span>

                                        <span className="ml-auto text-xs font-semibold text-[#263445]">
                                            {formatDate(policy.validFrom)}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <FiCalendar
                                            size={15}
                                            className="shrink-0 text-[#00A6A6]"
                                        />

                                        <span className="text-xs text-[#8493A3]">
                                            Valid Until:
                                        </span>

                                        <span className="ml-auto text-xs font-semibold text-[#263445]">
                                            {formatDate(policy.validUntil)}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-4 border-t border-[#DCE3EA] pt-3">
                                    <div className="flex items-center gap-2">
                                        <FiUser
                                            size={14}
                                            className="text-[#00A6A6]"
                                        />

                                        <span className="text-xs text-[#8493A3]">
                                            Created By
                                        </span>

                                        <span className="ml-auto text-xs font-semibold text-[#263445]">
                                            {policy.createdBy?.name ||
                                                policy.createdBy?.email ||
                                                'System'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Policies