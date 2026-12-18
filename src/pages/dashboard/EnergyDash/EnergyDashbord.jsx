import React, { useEffect, useState, useCallback } from 'react'
import useEnergyRealtime from '../../../services/realtime'
import { energyandCost, fetchLocatioData } from '../../../services/location'
import { MdEnergySavingsLeaf } from "react-icons/md";
import {
    FaLocationDot,
    FaGaugeHigh,
    FaBolt,
    FaMoneyBillWave,
    FaPlug,
    FaChartLine,
    FaWaveSquare,
    FaArrowTrendUp,
    FaTriangleExclamation,
    FaScaleBalanced
} from "react-icons/fa6";
import EnergyCards from './EnergyCards';
import AreaChart from '../../../component/Dashboard/Charts/AreaChart';
import EnergyCost from './EnergyCost';

const EnergyDashbord = () => {
    const [energyData, setEnergyData] = useState(null)
    const [energyCost, setEnergyCost] = useState(null)
    const [selectedMeter, setSelectedMeter] = useState('')

    const handleEnergyRealtime = useCallback((data) => {
        if (!data) return

        setEnergyData({
            ...data,
            meters: [...(data.meters || [])]
        })
    }, [])

    useEnergyRealtime(handleEnergyRealtime, setEnergyCost)

    const [CostEnergy, setCostEnergy] = useState([])
    const [Energy, setEnergy] = useState([])
    const [locations, setLocations] = useState([])

    const fetchLocations = async () => {
        try {
            const res = await fetchLocatioData()
            setLocations(res.result)
        }
        catch (err) {
            console.log(err)
        }
    }

    const fetchEnergyandCost = async () => {
        try {
            const res = await energyandCost()
            setEnergy(res.result.energyload || [])
            setCostEnergy(res.result.energyCost || [])
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchLocations()
        fetchEnergyandCost()
    }, [])

    const historicalTotal = Energy.reduce((total, snapshot) => {
        const snapshotSum = (snapshot?.meters || []).reduce((sum, meter) => {
            return sum + Number(meter?.total_energy_kwh || 0)
        }, 0)
        return total + snapshotSum
    }, 0)

    const realtimeTotal = (energyData?.meters || []).reduce((sum, meter) => {
        return sum + Number(meter?.total_energy_kwh || 0)
    }, 0)

    const grandTotalEnergy = historicalTotal + realtimeTotal

    return (
        <div className="space-y-6 p-1">

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D9EAF3] bg-white p-5 shadow-sm">
                <div>
                    <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E4F5FA] text-[#0891B2]">
                            <MdEnergySavingsLeaf className="text-2xl" />
                        </div>
                        <h2 className="text-xl font-bold tracking-tight text-[#123B55]">
                            Energy Overview
                        </h2>
                    </div>
                    <p className="mt-2 text-sm text-[#69869A]">
                        Monitor electricity consumption, power performance and operational costs
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#B9E8D0] bg-[#ECFDF5] px-4 py-2.5">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#10B981]" />
                    <span className="text-xs font-bold text-[#047857]">
                        System Monitoring Active
                    </span>
                </div>
            </div>

            <EnergyCards
                locations={locations}
                energyData={energyData}
                energyCost={energyCost}
                CostEnergy={CostEnergy}
            />

            <div className="">
                <EnergyCost
                    costData={CostEnergy}
                    costRealtimeData={energyCost}
                />
            </div>

            <div className="">
                <div>

                    <div className="">
                        <div>
                            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-[#123B55]">Energy Usage Analytics</h2>
                                    <p className="mt-1 text-sm text-gray-500">Monitor load and building area consumption by meter</p>
                                </div>

                                <select
                                    value={selectedMeter || energyData?.meters?.[0]?.device_id || Energy?.[0]?.meters?.[0]?.device_id || ''}
                                    onChange={(e) => setSelectedMeter(e.target.value)}
                                    className="rounded-xl border border-[#D9EAF3] bg-white px-4 py-2.5 text-sm font-semibold text-[#123B55] outline-none focus:border-emerald-500"
                                >
                                    {(energyData?.meters?.length ? energyData.meters : Energy?.[0]?.meters || []).map((meter) => (
                                        <option key={meter.device_id} value={meter.device_id}>
                                            {meter.location?.name || meter.device_id}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <section className=''>
                                <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <h2 className="text-xl font-bold text-[#123B55]">Load Usage Analytics</h2>
                                        <p className="mt-1 text-sm text-gray-500">Real-time energy consumption by load category</p>
                                    </div>
                                    <span className="flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"></span>
                                        Live Monitoring
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                                    {[
                                        'Chiller',
                                        'Pump',
                                        'Lift',
                                        'Fpump',
                                        'Lighting',
                                        'HVAC',
                                        'Server',
                                        'UPS',
                                        'Office_Equipment',
                                        'Kitchen_Equipment',
                                        'Other',
                                    ].map((category) => {
                                        const activeMeter = selectedMeter || energyData?.meters?.[0]?.device_id || Energy?.[0]?.meters?.[0]?.device_id

                                        const chartData = Array.from(
                                            new Map(
                                                Energy
                                                    .filter((snapshot) => new Date(snapshot.timestamp).getTime() >= Date.now() - 2 * 60 * 60 * 1000)
                                                    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
                                                    .map((snapshot) => [
                                                        Math.floor(new Date(snapshot.timestamp).getTime() / (2 * 60 * 1000)),
                                                        snapshot
                                                    ])
                                            ).values()
                                        ).map((snapshot) => {
                                            const meter = (snapshot.meters || []).find(
                                                meter => meter.device_id === activeMeter
                                            )

                                            return {
                                                name: new Date(snapshot.timestamp).toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    second: '2-digit',
                                                }),
                                                usage: Number(meter?.load_usage?.[category] || 0)
                                            }
                                        })

                                        const latestUsage = chartData.length
                                            ? chartData[chartData.length - 1].usage
                                            : 0;

                                        return (
                                            <div
                                                key={category}
                                                className="min-w-0 overflow-hidden rounded-2xl border border-[#D9EAF3] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-5"
                                            >
                                                <div className="mb-4 flex items-start justify-between gap-3">
                                                    <div className="min-w-0">
                                                        <h3 className="truncate text-sm font-bold text-[#123B55]">
                                                            {category.replace(/_/g, ' ')}
                                                        </h3>
                                                        <p className="mt-1 text-xs text-gray-400">Load consumption</p>
                                                    </div>
                                                    <span className="shrink-0 rounded-lg bg-cyan-50 px-2.5 py-1 text-xs font-semibold text-cyan-700">
                                                        kWh
                                                    </span>
                                                </div>

                                                <div className="mb-3">
                                                    <p className="text-2xl font-bold tabular-nums text-[#123B55]">
                                                        {latestUsage.toFixed(2)}
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-400">Latest usage</p>
                                                </div>

                                                <div className="w-full min-w-0">
                                                    <AreaChart
                                                        data={chartData}
                                                        xKey="name"
                                                        areas={[
                                                            {
                                                                dataKey: 'usage',
                                                                name: `${category.replace(/_/g, ' ')} (kWh)`,
                                                                color: '#0891B2',
                                                            }
                                                        ]}
                                                        height={220}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </section>

                            <section className='mt-8'>
                                <div className="mb-5">
                                    <h2 className="text-xl font-bold text-[#123B55]">Area Usage Analytics</h2>
                                    <p className="mt-1 text-sm text-gray-500">Real-time energy consumption by building area</p>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                                    {[
                                        'Canteen',
                                        'Server_Room',
                                        'Management_Room',
                                        'Office_Area',
                                        'Meeting_Room',
                                        'Lobby',
                                        'Parking',
                                        'Production_Area',
                                        'Warehouse',
                                        'Outdoor',
                                        'Other',
                                    ].map((category) => {
                                        const activeMeter = selectedMeter || energyData?.meters?.[0]?.device_id || Energy?.[0]?.meters?.[0]?.device_id

                                        const chartData = Array.from(
                                            new Map(
                                                Energy
                                                    .filter((snapshot) => new Date(snapshot.timestamp).getTime() >= Date.now() - 2 * 60 * 60 * 1000)
                                                    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
                                                    .map((snapshot) => [
                                                        Math.floor(new Date(snapshot.timestamp).getTime() / (2 * 60 * 1000)),
                                                        snapshot
                                                    ])
                                            ).values()
                                        ).map((snapshot) => {
                                            const meter = (snapshot.meters || []).find(
                                                meter => meter.device_id === activeMeter
                                            )

                                            const areaUsage = meter?.area_usage || {}

                                            return {
                                                name: new Date(snapshot.timestamp).toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    second: '2-digit',
                                                }),
                                                usage: Number(areaUsage[category] ?? areaUsage[category.toLowerCase()] ?? 0)
                                            }
                                        })

                                        const latestUsage = chartData.length
                                            ? chartData[chartData.length - 1].usage
                                            : 0;

                                        return (
                                            <div
                                                key={category}
                                                className="min-w-0 overflow-hidden rounded-2xl border border-[#D9EAF3] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-5"
                                            >
                                                <div className="mb-4 flex items-start justify-between gap-3">
                                                    <div className="min-w-0">
                                                        <h3 className="truncate text-sm font-bold text-[#123B55]">
                                                            {category.replace(/_/g, ' ')}
                                                        </h3>
                                                        <p className="mt-1 text-xs text-gray-400">Area consumption</p>
                                                    </div>
                                                    <span className="shrink-0 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                                        kWh
                                                    </span>
                                                </div>

                                                <div className="mb-3">
                                                    <p className="text-2xl font-bold tabular-nums text-[#123B55]">
                                                        {latestUsage.toFixed(2)}
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-400">Latest usage</p>
                                                </div>

                                                <div className="w-full min-w-0">
                                                    <AreaChart
                                                        data={chartData}
                                                        xKey="name"
                                                        areas={[
                                                            {
                                                                dataKey: 'usage',
                                                                name: `${category.replace(/_/g, ' ')} (kWh)`,
                                                                color: '#10B981',
                                                            }
                                                        ]}
                                                        height={220}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </section>


                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default EnergyDashbord