import React from 'react'
import {
    FaBolt,
    FaMoneyBillWave,
    FaGaugeHigh,
    FaArrowTrendUp,
    FaClock
} from 'react-icons/fa6'

const EnergyCost = ({ costData, costRealtimeData }) => {
    const historicalLatest = (costData || []).reduce((latest, item) => {
        if (!latest || new Date(item.timestamp) > new Date(latest.timestamp)) {
            return item
        }
        return latest
    }, null)

    const latest = costRealtimeData?.timestamp
        ? costRealtimeData
        : historicalLatest || {}

    const formatCurrency = (value) => `Rs. ${Number(value || 0).toLocaleString('en-LK', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`

    const meterColors = [
        {
            bg: 'bg-blue-50',
            border: 'border-blue-100',
            icon: 'bg-blue-100 text-blue-600',
            accent: 'text-blue-600',
            label: 'bg-blue-50 text-blue-700'
        },
        {
            bg: 'bg-cyan-50',
            border: 'border-cyan-100',
            icon: 'bg-cyan-100 text-cyan-600',
            accent: 'text-cyan-600',
            label: 'bg-cyan-50 text-cyan-700'
        },
        {
            bg: 'bg-emerald-50',
            border: 'border-emerald-100',
            icon: 'bg-emerald-100 text-emerald-600',
            accent: 'text-emerald-600',
            label: 'bg-emerald-50 text-emerald-700'
        },
        {
            bg: 'bg-indigo-50',
            border: 'border-indigo-100',
            icon: 'bg-indigo-100 text-indigo-600',
            accent: 'text-indigo-600',
            label: 'bg-indigo-50 text-indigo-700'
        },
        {
            bg: 'bg-teal-50',
            border: 'border-teal-100',
            icon: 'bg-teal-100 text-teal-600',
            accent: 'text-teal-600',
            label: 'bg-teal-50 text-teal-700'
        }
    ]

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-xl font-bold text-[#123B55]">Current Energy Cost</h2>
                    <p className="mt-1 text-sm text-[#7893A5]">
                        Real-time electricity consumption and expenditure overview
                    </p>
                </div>

                <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-emerald-700">
                        Live monitoring
                    </span>
                </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#CDEAF3] bg-gradient-to-br from-[#EAF8FC] via-white to-[#F0FAF8] p-6 shadow-sm">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#BCECF5] opacity-40" />
                <div className="absolute -bottom-16 right-28 h-40 w-40 rounded-full bg-emerald-100 opacity-40" />

                <div className="relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 text-cyan-600">
                            <FaMoneyBillWave className="text-xl" />
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-[#527187]">
                                Total Current Energy Cost
                            </p>
                            <p className="text-xs text-[#8AA1B1]">
                                Combined expenditure across all meters
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <h3 className="break-all text-3xl font-extrabold tracking-tight text-[#153D57] sm:text-4xl">
                                {formatCurrency(latest.total_cost)}
                            </h3>
                            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#527187]">
                                <FaBolt className="text-cyan-500" />
                                {Number(latest.total_kwh || 0).toFixed(2)} kWh consumed
                            </p>
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border border-white bg-white/80 px-4 py-3 shadow-sm">
                            <FaClock className="text-cyan-600" />
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8AA1B1]">
                                    Last updated
                                </p>
                                <p className="text-xs font-bold text-[#527187]">
                                    {latest.timestamp ? new Date(latest.timestamp).toLocaleString() : 'Waiting for data'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-white bg-white/80 p-3">
                            <p className="text-xs font-medium text-[#7893A5]">Total Meters</p>
                            <p className="mt-1 text-xl font-bold text-[#153D57]">
                                {latest.meter_costs?.length || 0}
                            </p>
                        </div>

                        <div className="rounded-xl border border-white bg-white/80 p-3">
                            <p className="text-xs font-medium text-[#7893A5]">Total Consumption</p>
                            <p className="mt-1 text-xl font-bold text-cyan-600">
                                {Number(latest.total_kwh || 0).toFixed(2)}
                                <span className="ml-1 text-xs">kWh</span>
                            </p>
                        </div>

                        <div className="col-span-2 rounded-xl border border-white bg-white/80 p-3 sm:col-span-1">
                            <p className="text-xs font-medium text-[#7893A5]">Average Cost / kWh</p>
                            <p className="mt-1 text-xl font-bold text-emerald-600">
                                {formatCurrency(
                                    Number(latest.total_kwh) > 0
                                        ? Number(latest.total_cost || 0) / Number(latest.total_kwh)
                                        : 0
                                )}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-lg font-bold text-[#153D57]">Meter-wise Current Cost</h3>
                        <p className="mt-1 text-xs text-[#8AA1B1]">
                            Individual consumption and electricity expenses
                        </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                        <FaGaugeHigh />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {(latest.meter_costs || []).map((meter, index) => {
                        const color = meterColors[index % meterColors.length]

                        return (
                            <div
                                key={meter.locationID}
                                className={`group relative min-w-0 overflow-hidden rounded-2xl border ${color.border} bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color.icon}`}>
                                        <FaBolt className="text-lg" />
                                    </div>

                                    <span className={`rounded-full px-3 py-1 text-[10px] font-bold ${color.label}`}>
                                        Meter {String(index + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <div className="relative z-10 mt-5">
                                    <p className="text-xs font-semibold text-[#7893A5]">
                                        Meter Location
                                    </p>

                                    <p className="mt-1 truncate text-sm font-bold text-[#153D57]" title={meter.locationID}>
                                        {meter.locationID}
                                    </p>

                                    <h4 className="mt-4 break-all text-2xl font-extrabold tracking-tight text-[#153D57]">
                                        {formatCurrency(meter.total_cost)}
                                    </h4>

                                    <div className="mt-4 flex items-center justify-between border-t border-[#EAF2F6] pt-3">
                                        <div className="flex items-center gap-2">
                                            <FaBolt className={color.accent} />
                                            <span className="text-xs font-semibold text-[#7893A5]">
                                                Energy consumed
                                            </span>
                                        </div>

                                        <span className={`text-sm font-bold ${color.accent}`}>
                                            {Number(meter.total_kwh || 0).toFixed(2)} kWh
                                        </span>
                                    </div>
                                </div>

                                <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full ${color.bg} opacity-60 transition-transform duration-300 group-hover:scale-125`} />
                            </div>
                        )
                    })}

                    {!latest.meter_costs?.length && (
                        <div className="col-span-full rounded-2xl border border-dashed border-[#CDE0E9] bg-[#F8FBFD] px-5 py-10 text-center">
                            <FaGaugeHigh className="mx-auto text-3xl text-[#A8C1D0]" />
                            <p className="mt-3 text-sm font-semibold text-[#527187]">
                                No meter cost data available
                            </p>
                            <p className="mt-1 text-xs text-[#8AA1B1]">
                                Waiting for energy cost data
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default EnergyCost