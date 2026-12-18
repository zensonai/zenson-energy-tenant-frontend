import React, { useEffect, useMemo, useState, useCallback } from 'react'
import {
    FaBolt,
    FaChartLine,
    FaGaugeHigh,
    FaBuilding,
    FaPlug,
    FaArrowTrendUp,
    FaArrowTrendDown,
    FaLocationDot,
    FaClock,
    FaCalendarDays,
    FaCircleCheck,
    FaTriangleExclamation,
    FaRotate
} from 'react-icons/fa6'
import { websiteEnergy } from '../../../services/website'
import useEnergyRealtime from '../../../services/realtime'


const Monitoring = () => {
    const [energyData, setEnergyData] = useState({
        energyload: [],
        energyCost: [],
        locationEnergy: []
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [period, setPeriod] = useState('HOURLY')

    const [realtimeEnergy, setRealtimeEnergy] = useState(null)
    const [realtimeCost, setRealtimeCost] = useState(null)

    const handleEnergyRealtime = useCallback((data) => {
        if (!data) return

        setRealtimeEnergy({
            ...data,
            meters: [...(data.meters || [])]
        })
    }, [])

    useEnergyRealtime(handleEnergyRealtime, setRealtimeCost)

    const fetchEnergy = async () => {
        setLoading(true)
        setError('')

        try {
            const res = await websiteEnergy()

            if (res.success === true) {
                setEnergyData({
                    energyload: res.result?.energyload || [],
                    energyCost: res.result?.energyCost || [],
                    locationEnergy: res.result?.locationEnergy || []
                })
            } else {
                setError(res.message || 'Unable to fetch energy information.')
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to connect to the energy monitoring service.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEnergy()
    }, [])

    const formatNumber = (value, decimals = 2) => {
        return Number(value || 0).toLocaleString('en-LK', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        })
    }

    const formatCurrency = (value) => {
        return `Rs. ${formatNumber(value)}`
    }

    const formatDate = (date) => {
        if (!date) return 'N/A'

        const parsed = new Date(date)

        if (Number.isNaN(parsed.getTime())) return 'N/A'

        return parsed.toLocaleString('en-LK', {
            dateStyle: 'medium',
            timeStyle: 'short'
        })
    }
    const latestEnergy = useMemo(() => {
        return realtimeEnergy || [...energyData.energyload].sort(
            (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
        )[0] || null
    }, [realtimeEnergy, energyData.energyload])

    const meters = latestEnergy?.meters || []

    const latestCost = useMemo(() => {
        return realtimeCost || [...energyData.energyCost].sort(
            (a, b) => new Date(b.timestamp || b.period_end) - new Date(a.timestamp || a.period_end)
        )[0] || null
    }, [realtimeCost, energyData.energyCost])

    const hourlyCosts = useMemo(() => {
        const hourlyData = {}

        energyData.energyCost
            .filter(item => item.period_type === 'HOURLY')
            .forEach(item => {
                const date = new Date(item.period_start)
                const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}-${date.getHours()}`

                if (!hourlyData[key]) {
                    hourlyData[key] = {
                        ...item,
                        total_kwh: 0,
                        total_cost: 0,
                        period_start: date
                    }
                }

                hourlyData[key].total_kwh += Number(item.total_kwh || 0)
                hourlyData[key].total_cost += Number(item.total_cost || 0)
            })

        return Object.values(hourlyData)
            .sort((a, b) => new Date(a.period_start) - new Date(b.period_start))
            .slice(-12)
    }, [energyData.energyCost])

    const monthlyCosts = useMemo(() => {
        return energyData.energyCost
            .filter(item => item.period_type === 'MONTHLY')
            .sort((a, b) => new Date(a.period_start) - new Date(b.period_start))
            .slice(-12)
    }, [energyData.energyCost])

    const chartData = period === 'HOURLY' ? hourlyCosts : monthlyCosts

    const totalActivePower = meters.reduce(
        (total, meter) => total + Number(meter.active_power_kw || 0), 0
    )

    const totalEnergy = meters.reduce(
        (total, meter) => total + Number(meter.total_energy_kwh || 0), 0
    )

    const totalCurrent = meters.reduce(
        (total, meter) => total + Number(meter.current_amp || 0), 0
    )

    const averageVoltage = meters.length
        ? meters.reduce((total, meter) => total + Number(meter.voltage_volt || 0), 0) / meters.length
        : 0

    const averagePowerFactor = meters.length
        ? meters.reduce((total, meter) => total + Number(meter.power_factor || 0), 0) / meters.length
        : 0

    const chartMaximum = Math.max(
        ...chartData.map(item => Number(item.total_kwh || 0)),
        1
    )

    const locationStats = useMemo(() => {
        return energyData.locationEnergy.map(location => {
            const locationMeters = meters.filter(
                meter => meter.location_id === location.location_id
            )

            const locationCost = latestCost?.meter_costs?.find(
                item => String(item.locationID) === String(location._id)
            )

            return {
                ...location,
                meterCount: locationMeters.length,
                totalEnergy: locationMeters.reduce(
                    (total, meter) => total + Number(meter.total_energy_kwh || 0), 0
                ),
                activePower: locationMeters.reduce(
                    (total, meter) => total + Number(meter.active_power_kw || 0), 0
                ),
                totalCost: Number(locationCost?.total_cost || 0)
            }
        })
    }, [energyData.locationEnergy, meters, latestCost])

    const loadUsage = useMemo(() => {
        const usage = {}

        meters.forEach(meter => {
            const values = meter.load_usage || {}

            Object.entries(values).forEach(([key, value]) => {
                usage[key] = (usage[key] || 0) + Number(value || 0)
            })
        })

        return Object.entries(usage).sort((a, b) => b[1] - a[1])
    }, [meters])

    const areaUsage = useMemo(() => {
        const usage = {}

        meters.forEach(meter => {
            const values = meter.area_usage || {}

            Object.entries(values).forEach(([key, value]) => {
                usage[key] = (usage[key] || 0) + Number(value || 0)
            })
        })

        return Object.entries(usage).sort((a, b) => b[1] - a[1])
    }, [meters])

    const maxUsage = (data) => Math.max(...data.map(item => item[1]), 1)

    const summaryCards = [
        {
            title: 'Total Energy Consumption',
            value: formatNumber(latestCost?.total_kwh ?? totalEnergy),
            unit: 'kWh',
            icon: <FaBolt />,
            description: 'Recorded energy consumption'
        },
        {
            title: 'Total Energy Cost',
            value: formatCurrency(latestCost?.total_cost),
            unit: '',
            icon: <FaChartLine />,
            description: 'Latest recorded energy cost'
        },
        {
            title: 'Connected Locations',
            value: energyData.locationEnergy.length,
            unit: 'Locations',
            icon: <FaBuilding />,
            description: 'Registered energy locations'
        },
        {
            title: 'Connected Meters',
            value: meters.length,
            unit: 'Meters',
            icon: <FaPlug />,
            description: 'Meters in latest readings'
        }
    ]

    if (loading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#F7F9FC]">
                <div className="text-center">
                    <FaRotate className="mx-auto animate-spin text-3xl text-[#00A6A6]" />
                    <p className="mt-4 text-sm font-semibold text-[#8493A3]">
                        Loading energy monitoring data...
                    </p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#F7F9FC] px-6">
                <div className="w-full max-w-md rounded-2xl border border-[#DCE3EA] bg-white p-8 text-center">
                    <FaTriangleExclamation className="mx-auto text-4xl text-red-500" />
                    <h2 className="mt-5 text-xl font-bold text-[#142B3B]">
                        Unable to Load Monitoring Data
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[#8493A3]">
                        {error}
                    </p>
                    <button
                        onClick={fetchEnergy}
                        className="mt-6 inline-flex items-center gap-3 rounded-lg bg-[#142B3B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4056]"
                    >
                        <FaRotate />
                        Try Again
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#F7F9FC]">
            <section className="border-b border-[#DCE3EA] bg-white">
                <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-20">
                    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DCE3EA] bg-[#EAF3F5] px-4 py-2 text-sm font-semibold text-[#142B3B]">
                                <FaBolt className="text-[#00A6A6]" />
                                EnergyZenson Platform
                            </div>

                            <h1 className="text-4xl font-bold tracking-tight text-[#142B3B] sm:text-5xl">
                                Energy Monitoring
                            </h1>

                            <p className="mt-5 max-w-2xl text-base leading-8 text-[#8493A3]">
                                Monitor energy consumption, analyze electricity costs and explore connected infrastructure through one centralized monitoring platform.
                            </p>

                            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-[#8493A3]">
                                <span className="flex items-center gap-2">
                                    <FaCircleCheck className="text-[#00A6A6]" />
                                    Monitoring overview
                                </span>
                                <span className="flex items-center gap-2">
                                    <FaClock className="text-[#00A6A6]" />
                                    Latest reading: {formatDate(latestEnergy?.timestamp)}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={fetchEnergy}
                            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-lg bg-[#142B3B] px-7 py-3 text-sm font-semibold text-white hover:bg-[#1D4056]"
                        >
                            <FaRotate />
                            Refresh Data
                        </button>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
                <div className="mb-8">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                        Energy Overview
                    </span>
                    <h2 className="mt-3 text-2xl font-bold text-[#142B3B]">
                        Platform Statistics
                    </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {summaryCards.map((item, index) => (
                        <div key={index} className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                            <div className="flex items-center justify-between">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                    {item.icon}
                                </div>
                                <FaArrowTrendUp className="text-[#00A6A6]" />
                            </div>

                            <p className="mt-6 text-sm font-medium text-[#8493A3]">
                                {item.title}
                            </p>

                            <h3 className="mt-2 break-words text-2xl font-bold text-[#142B3B]">
                                {item.value}
                            </h3>

                            {item.unit && (
                                <span className="mt-1 block text-xs font-medium text-[#8493A3]">
                                    {item.unit}
                                </span>
                            )}

                            <p className="mt-4 border-t border-[#DCE3EA] pt-4 text-xs text-[#8493A3]">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-10">
                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="rounded-xl border border-[#DCE3EA] bg-white p-6 lg:col-span-2">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                                    Energy Analytics
                                </span>
                                <h2 className="mt-2 text-xl font-bold text-[#142B3B]">
                                    Consumption & Cost History
                                </h2>
                            </div>

                            <div className="flex gap-2">
                                {['HOURLY', 'MONTHLY'].map(item => (
                                    <button
                                        key={item}
                                        onClick={() => setPeriod(item)}
                                        className={`rounded-lg px-4 py-2.5 text-xs font-bold ${period === item
                                            ? 'bg-[#142B3B] text-white'
                                            : 'border border-[#DCE3EA] bg-white text-[#8493A3] hover:border-[#00A6A6]'
                                            }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-5">
                            <div>
                                <p className="text-xs text-[#8493A3]">Recorded Energy</p>
                                <p className="mt-1 text-xl font-bold text-[#142B3B]">
                                    {formatNumber(chartData.reduce((total, item) => total + Number(item.total_kwh || 0), 0))} kWh
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-[#8493A3]">Recorded Cost</p>
                                <p className="mt-1 text-xl font-bold text-[#142B3B]">
                                    {formatCurrency(chartData.reduce((total, item) => total + Number(item.total_cost || 0), 0))}
                                </p>
                            </div>
                        </div>

                        {chartData.length > 0 ? (
                            <div className="mt-10 flex h-64 items-end gap-3 border-b border-l border-[#DCE3EA] px-3 pb-2 sm:gap-5">
                                {chartData.map((item, index) => {
                                    const height = (Number(item.total_kwh || 0) / chartMaximum) * 100

                                    return (
                                        <div key={item._id || index} className="group flex h-full min-w-0 flex-1 flex-col justify-end">
                                            <div className="relative flex flex-1 items-end">
                                                <div
                                                    title={`${formatNumber(item.total_kwh)} kWh | ${formatCurrency(item.total_cost)}`}
                                                    style={{ height: `${Math.max(height, 2)}%` }}
                                                    className="w-full rounded-t-md bg-[#00A6A6] transition-all duration-300 group-hover:bg-[#142B3B]"
                                                />
                                            </div>
                                            <span className="mt-3 truncate text-center text-[10px] font-medium text-[#8493A3]">
                                                {period === 'HOURLY'
                                                    ? new Date(item.period_start).toLocaleTimeString('en-LK', { hour: '2-digit', minute: '2-digit' })
                                                    : new Date(item.period_start).toLocaleDateString('en-LK', { month: 'short', year: '2-digit' })}
                                            </span>
                                        </div>
                                    )
                                })}
                            </div>
                        ) : (
                            <div className="flex h-64 items-center justify-center text-sm text-[#8493A3]">
                                No {period.toLowerCase()} energy records available.
                            </div>
                        )}

                        <div className="mt-5 flex items-center gap-2 text-xs text-[#8493A3]">
                            <span className="h-2.5 w-2.5 rounded-sm bg-[#00A6A6]" />
                            Energy consumption (kWh)
                        </div>
                    </div>

                    <div className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                            Meter Performance
                        </span>
                        <h2 className="mt-2 text-xl font-bold text-[#142B3B]">
                            Electrical Readings
                        </h2>

                        <div className="mt-7 space-y-5">
                            {[
                                { label: 'Total Active Power', value: formatNumber(totalActivePower), unit: 'kW', icon: <FaBolt /> },
                                { label: 'Total Current', value: formatNumber(totalCurrent), unit: 'A', icon: <FaGaugeHigh /> },
                                { label: 'Average Voltage', value: formatNumber(averageVoltage), unit: 'V', icon: <FaPlug /> },
                                { label: 'Average Power Factor', value: formatNumber(averagePowerFactor, 3), unit: '', icon: <FaChartLine /> }
                            ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between border-b border-[#DCE3EA] pb-4 last:border-0">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                            {item.icon}
                                        </div>
                                        <p className="text-xs font-semibold text-[#8493A3]">
                                            {item.label}
                                        </p>
                                    </div>
                                    <p className="text-sm font-bold text-[#142B3B]">
                                        {item.value} <span className="text-xs font-medium text-[#8493A3]">{item.unit}</span>
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-10">
                <div className="mb-7">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                        Infrastructure
                    </span>
                    <h2 className="mt-3 text-2xl font-bold text-[#142B3B]">
                        Location Energy Overview
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-[#8493A3]">
                        Explore energy readings and cost information across registered locations.
                    </p>
                </div>

                {locationStats.length > 0 ? (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {locationStats.map(location => (
                            <div key={location._id} className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                        <FaLocationDot />
                                    </div>
                                    <span className="rounded-full bg-[#EAF3F5] px-3 py-1 text-[10px] font-bold text-[#00A6A6]">
                                        {location.status || 'REGISTERED'}
                                    </span>
                                </div>

                                <h3 className="mt-5 text-lg font-bold text-[#142B3B]">
                                    {location.location_name}
                                </h3>
                                <p className="mt-1 text-xs text-[#8493A3]">
                                    {location.location_id} · {location.region}
                                </p>

                                <div className="mt-6 grid grid-cols-2 gap-3">
                                    <div className="rounded-lg bg-[#F7F9FC] p-4">
                                        <p className="text-xs text-[#8493A3]">Consumption</p>
                                        <p className="mt-2 text-lg font-bold text-[#142B3B]">
                                            {formatNumber(location.totalEnergy)}
                                        </p>
                                        <span className="text-[10px] text-[#8493A3]">kWh</span>
                                    </div>

                                    <div className="rounded-lg bg-[#F7F9FC] p-4">
                                        <p className="text-xs text-[#8493A3]">Active Power</p>
                                        <p className="mt-2 text-lg font-bold text-[#142B3B]">
                                            {formatNumber(location.activePower)}
                                        </p>
                                        <span className="text-[10px] text-[#8493A3]">kW</span>
                                    </div>
                                </div>

                                <div className="mt-5 flex items-center justify-between border-t border-[#DCE3EA] pt-5">
                                    <div>
                                        <p className="text-xs text-[#8493A3]">Connected Meters</p>
                                        <p className="mt-1 font-bold text-[#142B3B]">
                                            {location.meterCount}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-[#8493A3]">Recorded Cost</p>
                                        <p className="mt-1 font-bold text-[#142B3B]">
                                            {formatCurrency(location.totalCost)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-xl border border-[#DCE3EA] bg-white p-10 text-center text-sm text-[#8493A3]">
                        No location information available.
                    </div>
                )}
            </section>

            <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-10">
                <div className="mb-7">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                        Consumption Analysis
                    </span>
                    <h2 className="mt-3 text-2xl font-bold text-[#142B3B]">
                        Load & Area Usage
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-[#8493A3]">
                        Review the load and area usage readings collected from connected energy meters.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {[
                        { title: 'Load Usage', data: loadUsage, icon: <FaBolt /> },
                        { title: 'Area Usage', data: areaUsage, icon: <FaBuilding /> }
                    ].map((section, index) => (
                        <div key={index} className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                            <div className="flex items-center gap-3 border-b border-[#DCE3EA] pb-5">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3F5] text-lg text-[#00A6A6]">
                                    {section.icon}
                                </div>
                                <h3 className="text-lg font-bold text-[#142B3B]">
                                    {section.title}
                                </h3>
                            </div>

                            {section.data.length > 0 ? (
                                <div className="mt-6 space-y-6">
                                    {section.data.map(([name, value]) => (
                                        <div key={name}>
                                            <div className="mb-2 flex items-center justify-between gap-3">
                                                <p className="text-sm font-semibold text-[#263445]">
                                                    {name}
                                                </p>
                                                <p className="text-sm font-bold text-[#142B3B]">
                                                    {formatNumber(value)} kWh
                                                </p>
                                            </div>
                                            <div className="h-2.5 overflow-hidden rounded-full bg-[#EAF3F5]">
                                                <div
                                                    style={{ width: `${(value / maxUsage(section.data)) * 100}%` }}
                                                    className="h-full rounded-full bg-[#00A6A6]"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex h-40 items-center justify-center text-sm text-[#8493A3]">
                                    No {section.title.toLowerCase()} data available.
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
                <div className="mb-7">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                        Connected Devices
                    </span>
                    <h2 className="mt-3 text-2xl font-bold text-[#142B3B]">
                        Energy Meter Readings
                    </h2>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left">
                            <thead className="border-b border-[#DCE3EA] bg-[#F7F9FC]">
                                <tr className="text-xs font-bold text-[#8493A3]">
                                    <th className="px-6 py-5">DEVICE ID</th>
                                    <th className="px-6 py-5">LOCATION</th>
                                    <th className="px-6 py-5">VOLTAGE</th>
                                    <th className="px-6 py-5">CURRENT</th>
                                    <th className="px-6 py-5">POWER FACTOR</th>
                                    <th className="px-6 py-5">ACTIVE POWER</th>
                                    <th className="px-6 py-5">TOTAL ENERGY</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-[#DCE3EA]">
                                {meters.length > 0 ? meters.map((meter, index) => (
                                    <tr key={meter.device_id || index} className="hover:bg-[#F7F9FC]">
                                        <td className="px-6 py-5 text-sm font-bold text-[#142B3B]">
                                            {meter.device_id}
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-sm font-semibold text-[#263445]">
                                                {meter.location?.name || meter.location_id}
                                            </p>
                                            <p className="mt-1 text-xs text-[#8493A3]">
                                                {meter.location?.region || 'N/A'}
                                            </p>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-[#263445]">
                                            {formatNumber(meter.voltage_volt)} V
                                        </td>
                                        <td className="px-6 py-5 text-sm text-[#263445]">
                                            {formatNumber(meter.current_amp)} A
                                        </td>
                                        <td className="px-6 py-5 text-sm text-[#263445]">
                                            {formatNumber(meter.power_factor, 3)}
                                        </td>
                                        <td className="px-6 py-5 text-sm font-semibold text-[#142B3B]">
                                            {formatNumber(meter.active_power_kw)} kW
                                        </td>
                                        <td className="px-6 py-5 text-sm font-bold text-[#00A6A6]">
                                            {formatNumber(meter.total_energy_kwh)} kWh
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="7" className="px-6 py-12 text-center text-sm text-[#8493A3]">
                                            No energy meter readings available.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section className="border-t border-[#DCE3EA] bg-white px-6 py-16 lg:px-10">
                <div className="mx-auto max-w-7xl rounded-2xl bg-[#142B3B] px-7 py-14 text-center sm:px-12">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-[#00C2B2]">
                        <FaBolt />
                    </div>

                    <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
                        Smarter energy monitoring starts here
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#C3D0D9]">
                        EnergyZenson brings energy consumption, cost analytics and connected infrastructure together in one platform.
                    </p>
                </div>
            </section>
        </div>
    )
}

export default Monitoring
