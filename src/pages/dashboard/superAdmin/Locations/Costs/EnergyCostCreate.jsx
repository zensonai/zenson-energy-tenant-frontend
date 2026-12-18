
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    FaBolt,
    FaCoins,
    FaLayerGroup,
} from 'react-icons/fa6'

import useForm from '../../../../../hooks/useForm'
import Toast from '../../../../../component/Toast/Toast'
import DefaultInput from '../../../../../component/Form/DefaultInput'
import Dropdown from '../../../../../component/Form/Dropdown'
import DefaultButton from '../../../../../component/Buttons/DefaultButton'
import { createEnergyCost } from '../../../../../services/location'

const CEB_DOMESTIC_RANGES = [
    { min_units: 0, max_units: 30 },
    { min_units: 31, max_units: 60 },
    { min_units: 61, max_units: 90 },
    { min_units: 91, max_units: 120 },
    { min_units: 121, max_units: 180 },
    { min_units: 181, max_units: 999999 },
]

const EnergyCostCreate = () => {
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const navigate = useNavigate()

    const { values, handleChange, setValues } = useForm({
        currency: 'LKR',
        ranges: CEB_DOMESTIC_RANGES.map(range => ({
            min_units: range.min_units,
            max_units: range.max_units,
            energy_cost: '',
            fixed_charge: ''
        }))
    })

    const handleRangeChange = (index, e) => {
        const updatedRanges = [...values.ranges]

        updatedRanges[index] = {
            ...updatedRanges[index],
            [e.target.name]: e.target.value
        }

        setValues({
            ...values,
            ranges: updatedRanges
        })
    }

    const headleCreateCost = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const formData = {
                currency: values.currency,
                ranges: values.ranges.map(range => ({
                    min_units: range.min_units,
                    max_units: range.max_units,
                    energy_cost: Number(range.energy_cost),
                    fixed_charge: Number(range.fixed_charge)
                }))
            }

            const res = await createEnergyCost(formData)

            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message,
                })

                setTimeout(() => {
                    navigate('/dashboard/costs/energy-cost', { replace: true })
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
        <div className="min-h-screen">
            {toast && (
                <div className="fixed right-5 top-5 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className="w-full">
                <div className="mb-8">
                    <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3F5] text-[#00A6A6]">
                            <FaBolt className="text-2xl" />
                        </div>

                        <div>
                            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#00A6A6]">
                                Energy Management
                            </p>

                            <h1 className="text-2xl font-extrabold tracking-tight text-[#142B3B] sm:text-3xl">
                                Create Energy Cost
                            </h1>

                            <p className="mt-1 text-sm text-[#8493A3]">
                                Configure electricity pricing and consumption ranges.
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={headleCreateCost} className="space-y-6">
                    <div className="overflow-hidden rounded-2xl border border-[#E1EAF0] bg-white shadow-sm">
                        <div className="border-b border-[#E8EDF1] px-6 py-5 sm:px-8">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3F5] text-[#00A6A6]">
                                    <FaCoins />
                                </div>

                                <div>
                                    <h2 className="text-base font-extrabold text-[#142B3B]">
                                        General Configuration
                                    </h2>

                                    <p className="mt-1 text-xs text-[#8493A3]">
                                        Configure your electricity tariff currency.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="sm:max-w-sm">
                                <Dropdown
                                    label="Currency"
                                    name="currency"
                                    value={values.currency}
                                    onChange={handleChange}
                                    required
                                    options={[
                                        {
                                            value: 'LKR',
                                            label: 'LKR - Sri Lankan Rupee'
                                        }
                                    ]}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#E1EAF0] bg-white shadow-sm">
                        <div className="flex flex-col justify-between gap-4 border-b border-[#E8EDF1] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3F5] text-[#00A6A6]">
                                    <FaLayerGroup />
                                </div>

                                <div>
                                    <h2 className="text-base font-extrabold text-[#142B3B]">
                                        Electricity Consumption Ranges
                                    </h2>

                                    <p className="mt-1 text-xs text-[#8493A3]">
                                        Enter energy costs and fixed charges for each CEB range.
                                    </p>
                                </div>
                            </div>

                            <span className="w-fit rounded-lg bg-[#EAF3F5] px-3 py-1.5 text-xs font-bold text-[#287C80]">
                                {values.ranges.length} CEB Tariff Ranges
                            </span>
                        </div>

                        <div className="space-y-5 p-5 sm:p-8">
                            {values.ranges.map((range, index) => (
                                <div
                                    key={index}
                                    className="overflow-hidden rounded-xl border border-[#E1EAF0] bg-[#FAFCFD]"
                                >
                                    <div className="flex items-center justify-between border-b border-[#E8EDF1] bg-white px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3F5] text-sm font-extrabold text-[#00A6A6]">
                                                {String(index + 1).padStart(2, '0')}
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-extrabold text-[#263445]">
                                                    Tariff Range {index + 1}
                                                </h3>

                                                <p className="text-[11px] text-[#8493A3]">
                                                    {range.max_units === 999999
                                                        ? 'Above 180 Units'
                                                        : `${range.min_units} - ${range.max_units} Units`}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="rounded-lg bg-[#EAF3F5] px-3 py-1.5 text-[11px] font-bold text-[#287C80]">
                                            CEB
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                                        <DefaultInput
                                            label="Energy Cost (LKR)"
                                            name="energy_cost"
                                            type="number"
                                            value={range.energy_cost}
                                            onChange={(e) => handleRangeChange(index, e)}
                                            placeholder="Enter cost per unit"
                                            required
                                        />

                                        <DefaultInput
                                            label="Fixed Charge (LKR)"
                                            name="fixed_charge"
                                            type="number"
                                            value={range.fixed_charge}
                                            onChange={(e) => handleRangeChange(index, e)}
                                            placeholder="Enter fixed charge"
                                            required
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard/costs/energy-cost')}
                            className="rounded-xl border border-[#DCE5EB] bg-white px-6 py-3 text-sm font-bold text-[#526477] transition hover:bg-[#F4F8FA]"
                        >
                            Cancel
                        </button>

                        <DefaultButton
                            type="submit"
                            disabled={loading}
                            label={
                                loading
                                    ? 'Creating...'
                                    : (
                                        <span className="flex items-center justify-center gap-2">
                                            <FaBolt />
                                            Create Energy Cost
                                        </span>
                                    )
                            }
                        />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EnergyCostCreate
