import React, { useEffect, useState } from 'react'
import { FaBolt, FaMoneyBillWave, FaCheckCircle } from 'react-icons/fa'
import { fetchEnergyCosts, updateCostStatus } from '../../../../../services/location'
import Toast from '../../../../../component/Toast/Toast'
import DefaultButton from '../../../../../component/Buttons/DefaultButton'

const EnergyCosts = () => {
    const [costs, setCosts] = useState([])
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    const fetchCosts = async () => {
        try {
            const res = await fetchEnergyCosts()
            setCosts(res.result)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchCosts()
    }, [])

    const headleUpdateCostStatus = async (e, id) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await updateCostStatus(id)
            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message,
                })

                setTimeout(() => {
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

    return (
        <div className="w-full space-y-6">
            {toast && (
                <div className="fixed right-5 top-5 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-bold text-gray-800">Energy Cost Configuration</h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Electricity consumption rates and fixed charges
                    </p>
                </div>
            </div>

            {costs.map((cost) => {
                return (
                    <div
                        key={cost._id}
                        className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
                    >
                        <div className="flex flex-col gap-4 border-b border-gray-100 bg-gray-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                                    <FaBolt size={20} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-gray-800">Electricity Tariff</h3>
                                    <p className="text-sm text-gray-500">
                                        Currency: {cost.currency}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${cost.status === 'ACTIVE'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-gray-100 text-gray-600'
                                    }`}>
                                    <FaCheckCircle size={12} />
                                    {cost.status}
                                </span>

                                <DefaultButton
                                    type="button"
                                    onClick={(e) => headleUpdateCostStatus(e, cost._id)}
                                    loading={loading}
                                    disabled={loading}
                                    label={cost.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
                            {cost.ranges.map((range, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-amber-300"
                                    >
                                        <div className="mb-4 flex items-center justify-between">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                                Tariff Range {index + 1}
                                            </span>
                                            <FaBolt className="text-amber-500" />
                                        </div>

                                        <div className="mb-4">
                                            <p className="text-sm text-gray-500">Consumption Units</p>
                                            <p className="mt-1 text-lg font-bold text-gray-800">
                                                {range.min_units.toLocaleString()} – {
                                                    range.max_units === 999999
                                                        ? 'Above'
                                                        : range.max_units.toLocaleString()
                                                }
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
                                            <div>
                                                <div className="flex items-center gap-1 text-gray-400">
                                                    <FaBolt size={11} />
                                                    <span className="text-xs">Per Unit</span>
                                                </div>
                                                <p className="mt-1 text-lg font-bold text-amber-600">
                                                    {cost.currency} {range.energy_cost.toLocaleString()}
                                                </p>
                                            </div>

                                            <div>
                                                <div className="flex items-center gap-1 text-gray-400">
                                                    <FaMoneyBillWave size={12} />
                                                    <span className="text-xs">Fixed Charge</span>
                                                </div>
                                                <p className="mt-1 text-lg font-bold text-gray-800">
                                                    {cost.currency} {range.fixed_charge.toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="border-t border-gray-100 bg-gray-50 px-5 py-3">
                            <p className="text-xs text-gray-400">
                                Last updated: {new Date(cost.updatedAt).toLocaleString()}
                            </p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default EnergyCosts