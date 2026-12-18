
import React from 'react'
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

const EnergyCards = ({ locations, energyData, energyCost, CostEnergy }) => {

    const cardData = [
        {
            id: 1,
            name: "Total Locations",
            desc: "Total registered monitoring locations",
            detail: "Infrastructure overview",
            icon: FaLocationDot,
            countdata: locations.length,
            unit: "Locations",
            color: "blue"
        },
        {
            id: 2,
            name: "Active Meters",
            desc: "Meters currently reporting data",
            detail: "Real-time monitoring",
            icon: FaGaugeHigh,
            countdata: energyData?.meters?.length ?? 0,
            unit: "Connected meters",
            color: "green"
        },
        {
            id: 3,
            name: "Total Energy",
            desc: "Accumulated electricity consumption",
            detail: "Energy consumption",
            icon: FaBolt,
            countdata: `${(energyData?.meters?.reduce((total, meter) => total + (meter.total_energy_kwh ?? 0), 0) ?? 0).toFixed(2)} kWh`,
            unit: "Kilowatt-hours",
            color: "cyan"
        },
        {
            id: 4,
            name: "Total Cost",
            desc: "Total calculated electricity expenses",
            detail: "Energy expenditure",
            icon: FaMoneyBillWave,
            countdata: `LKR ${Number(energyCost?.total_cost ?? CostEnergy?.total_cost ?? 0).toFixed(2)}`,
            unit: "Sri Lankan Rupees",
            color: "emerald"
        },
        {
            id: 5,
            name: "Active Power",
            desc: "Real-time active power consumption",
            detail: "Actual power utilization",
            icon: FaPlug,
            countdata: `${(energyData?.meters?.reduce((total, meter) => total + (meter.active_power_kw ?? 0), 0) ?? 0).toFixed(2)} kW`,
            unit: "Kilowatts",
            color: "orange"
        },
        {
            id: 6,
            name: "Apparent Power",
            desc: "Combined apparent power across meters",
            detail: "Total electrical load",
            icon: FaChartLine,
            countdata: `${(energyData?.meters?.reduce((total, meter) => total + (meter.apparent_power_kva ?? 0), 0) ?? 0).toFixed(2)} kVA`,
            unit: "Kilovolt-amperes",
            color: "indigo"
        },
        {
            id: 7,
            name: "Average Voltage",
            desc: "Average voltage across monitored meters",
            detail: "Voltage level",
            icon: FaWaveSquare,
            countdata: `${energyData?.meters?.length ? (energyData.meters.reduce((total, meter) => total + (meter.voltage_volt ?? 0), 0) / energyData.meters.length).toFixed(2) : "0.00"} V`,
            unit: "Volts",
            color: "sky"
        },
        {
            id: 8,
            name: "Average Current",
            desc: "Average current across monitored meters",
            detail: "Electrical current flow",
            icon: FaArrowTrendUp,
            countdata: `${energyData?.meters?.length ? (energyData.meters.reduce((total, meter) => total + (meter.current_amp ?? 0), 0) / energyData.meters.length).toFixed(2) : "0.00"} A`,
            unit: "Amperes",
            color: "teal"
        },
        {
            id: 9,
            name: "Maximum Demand",
            desc: "Combined maximum recorded demand",
            detail: "Peak electrical demand",
            icon: FaTriangleExclamation,
            countdata: `${(energyData?.meters?.reduce((total, meter) => total + (meter.maximum_demand_kva ?? 0), 0) ?? 0).toFixed(2)} kVA`,
            unit: "Peak demand",
            color: "amber"
        },
        {
            id: 10,
            name: "Power Factor",
            desc: "Average power factor across monitored meters",
            detail: "Power utilization quality",
            icon: FaScaleBalanced,
            countdata: `${energyData?.meters?.length ? (energyData.meters.reduce((total, meter) => total + (meter.power_factor ?? 0), 0) / energyData.meters.length).toFixed(2) : "0.00"}`,
            unit: "Efficiency indicator",
            color: "violet"
        }
    ]

    const colorStyles = {
        blue: "bg-blue-50 text-blue-600 border-blue-100",
        green: "bg-green-50 text-green-600 border-green-100",
        cyan: "bg-cyan-50 text-cyan-600 border-cyan-100",
        emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
        orange: "bg-orange-50 text-orange-600 border-orange-100",
        indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
        sky: "bg-sky-50 text-sky-600 border-sky-100",
        teal: "bg-teal-50 text-teal-600 border-teal-100",
        amber: "bg-amber-50 text-amber-600 border-amber-100",
        violet: "bg-violet-50 text-violet-600 border-violet-100"
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {cardData.map((carddata, index) => {
                const Icon = carddata.icon

                return (
                    <div
                        key={index}
                        className="group relative min-w-0 overflow-hidden rounded-2xl border border-[#DCEBF3] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#67C7DF] hover:shadow-lg hover:shadow-[#0891B2]/10"
                    >
                        <div className="flex items-center justify-between">
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${colorStyles[carddata.color]} transition-transform duration-300 group-hover:scale-110`}>
                                <Icon className="text-xl" />
                            </div>

                            <span className="text-[10px] font-bold tracking-widest text-[#B5C9D6]">
                                #{String(index + 1).padStart(2, "0")}
                            </span>
                        </div>

                        <div className="relative z-10 mt-5">
                            <p className="text-sm font-semibold text-[#527187]">
                                {carddata.name}
                            </p>

                            <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
                                <span className="break-all text-2xl font-bold tracking-tight text-[#153D57]">
                                    {carddata.countdata}
                                </span>
                            </div>

                            <p className="mt-1 text-[11px] font-bold text-[#0891B2]">
                                {carddata.unit}
                            </p>

                            <p className="mt-2 text-xs leading-5 text-[#8AA1B1]">
                                {carddata.desc}
                            </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#EAF2F6] pt-3">
                            <div className="flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
                                <span className="text-[10px] font-semibold text-[#7893A5]">
                                    Live monitoring
                                </span>
                            </div>

                            <FaArrowTrendUp className="text-xs text-[#0891B2]" />
                        </div>

                        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#E0F5FA] opacity-60 transition-all duration-300 group-hover:scale-125 group-hover:bg-[#BCECF5]" />
                    </div>
                )
            })}
        </div>
    )
}

export default EnergyCards
