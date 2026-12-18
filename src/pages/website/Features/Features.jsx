import React from 'react'
import {
    FaBolt,
    FaChartLine,
    FaGaugeHigh,
    FaShieldHalved,
    FaPlug,
    FaBuilding,
    FaDatabase,
    FaTowerBroadcast,
    FaLeaf,
    FaArrowRight,
    FaCircleCheck,
    FaSliders,
    FaFileLines,
    FaBell
} from 'react-icons/fa6'

const Features = () => {
    const features = [
        {
            icon: <FaBolt />,
            title: 'Real-Time Energy Monitoring',
            description: 'Monitor electricity consumption and energy readings as they are collected, giving you a clearer view of your energy usage.',
            points: ['Live meter readings', 'Consumption visibility', 'Centralized monitoring']
        },
        {
            icon: <FaChartLine />,
            title: 'Energy Analytics',
            description: 'Understand energy usage patterns through organized data and visual insights that support better decisions.',
            points: ['Usage trends', 'Historical comparisons', 'Performance insights']
        },
        {
            icon: <FaGaugeHigh />,
            title: 'Performance Tracking',
            description: 'Keep track of energy performance across connected meters and infrastructure from one centralized platform.',
            points: ['Meter performance', 'Energy statistics', 'Operational overview']
        },
        {
            icon: <FaBuilding />,
            title: 'Infrastructure Monitoring',
            description: 'Organize and monitor energy infrastructure, including transformers and connected electricity meters.',
            points: ['Transformer monitoring', 'Meter management', 'Infrastructure visibility']
        },
        {
            icon: <FaTowerBroadcast />,
            title: 'Device Connectivity',
            description: 'Maintain visibility into connected monitoring devices and their communication status.',
            points: ['Connection status', 'Device availability', 'Communication monitoring']
        },
        {
            icon: <FaShieldHalved />,
            title: 'System Reliability',
            description: 'Identify unusual device conditions and monitoring interruptions through centralized status information.',
            points: ['Status monitoring', 'Issue visibility', 'Operational awareness']
        },
        {
            icon: <FaDatabase />,
            title: 'Historical Energy Data',
            description: 'Keep energy information organized so previous readings can be reviewed and compared when needed.',
            points: ['Reading history', 'Stored energy records', 'Data comparisons']
        },
        {
            icon: <FaSliders />,
            title: 'Centralized Management',
            description: 'Access important energy monitoring information and infrastructure details through a unified interface.',
            points: ['Centralized dashboard', 'Organized information', 'Simplified management']
        },
        {
            icon: <FaFileLines />,
            title: 'Energy Reports',
            description: 'Review structured energy information to understand consumption and monitor infrastructure performance.',
            points: ['Energy summaries', 'Usage information', 'Performance reviews']
        },
        {
            icon: <FaBell />,
            title: 'Status Notifications',
            description: 'Stay aware of important monitoring conditions and device status changes through system notifications.',
            points: ['Device status updates', 'Important alerts', 'Monitoring awareness']
        },
        {
            icon: <FaPlug />,
            title: 'Connected Energy Network',
            description: 'Bring energy meters and infrastructure information together within one monitoring environment.',
            points: ['Connected meters', 'Infrastructure overview', 'Unified monitoring']
        },
        {
            icon: <FaLeaf />,
            title: 'Energy Efficiency Insights',
            description: 'Use consumption information and performance trends to identify opportunities for more efficient energy usage.',
            points: ['Consumption awareness', 'Efficiency insights', 'Better energy decisions']
        }
    ]

    return (
        <div className="min-h-screen bg-[#F7F9FC]">
            <section className="border-b border-[#DCE3EA] bg-white">
                <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
                    <div className="grid items-center gap-14 lg:grid-cols-2">
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DCE3EA] bg-[#EAF3F5] px-4 py-2 text-sm font-semibold text-[#142B3B]">
                                <FaBolt className="text-[#00A6A6]" />
                                EnergyZenson Platform
                            </div>

                            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-[#142B3B] sm:text-5xl lg:text-6xl">
                                Powerful features for smarter energy monitoring
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-[#8493A3] sm:text-lg">
                                EnergyZenson brings energy readings, infrastructure monitoring and performance insights together in one centralized platform.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <a
                                    href="/monitoring"
                                    className="inline-flex items-center gap-3 rounded-lg bg-[#142B3B] px-7 py-4 text-sm font-semibold text-white hover:bg-[#1D4056]"
                                >
                                    Explore Monitoring
                                    <FaArrowRight />
                                </a>

                                <a
                                    href="/about"
                                    className="inline-flex items-center gap-3 rounded-lg border border-[#DCE3EA] bg-white px-7 py-4 text-sm font-semibold text-[#142B3B] hover:border-[#00A6A6]"
                                >
                                    About EnergyZenson
                                </a>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-[#DCE3EA] bg-[#F7F9FC] p-5 sm:p-8">
                            <div className="flex items-center justify-between border-b border-[#DCE3EA] pb-5">
                                <div>
                                    <p className="text-sm font-semibold text-[#142B3B]">Energy Overview</p>
                                    <p className="mt-1 text-xs text-[#8493A3]">Platform feature preview</p>
                                </div>
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                    <FaBolt />
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                                    <FaChartLine className="text-xl text-[#00A6A6]" />
                                    <p className="mt-5 text-2xl font-bold text-[#142B3B]">Analytics</p>
                                    <p className="mt-1 text-xs text-[#8493A3]">Energy insights</p>
                                </div>

                                <div className="rounded-xl border border-[#DCE3EA] bg-white p-5">
                                    <FaGaugeHigh className="text-xl text-[#00A6A6]" />
                                    <p className="mt-5 text-2xl font-bold text-[#142B3B]">Monitoring</p>
                                    <p className="mt-1 text-xs text-[#8493A3]">Device performance</p>
                                </div>
                            </div>

                            <div className="mt-4 rounded-xl border border-[#DCE3EA] bg-white p-5">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-semibold text-[#142B3B]">Connected Infrastructure</p>
                                    <span className="rounded-full bg-[#EAF3F5] px-3 py-1 text-xs font-semibold text-[#00A6A6]">
                                        Platform
                                    </span>
                                </div>

                                <div className="mt-6 space-y-3">
                                    {[
                                        { label: 'Energy Network', width: 'w-full' },
                                        { label: 'Transformers', width: 'w-[85%]' },
                                        { label: 'Electricity Meters', width: 'w-[70%]' }
                                    ].map((item) => (
                                        <div key={item.label} className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F5] text-sm text-[#00A6A6]">
                                                <FaPlug />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-xs font-medium text-[#263445]">{item.label}</p>
                                                <div className="mt-2 h-2 rounded-full bg-[#EAF3F5]">
                                                    <div className={`h-2 rounded-full bg-[#00A6A6] ${item.width}`} />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 lg:px-10 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-14 max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                            Platform Capabilities
                        </span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl">
                            Everything you need to monitor energy
                        </h2>
                        <p className="mt-5 leading-7 text-[#8493A3]">
                            Discover the capabilities that help you understand energy consumption, monitor infrastructure and manage your energy information.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="rounded-xl border border-[#DCE3EA] bg-white p-7 hover:border-[#00A6A6]"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                    {feature.icon}
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-[#142B3B]">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#8493A3]">
                                    {feature.description}
                                </p>

                                <div className="mt-6 space-y-3 border-t border-[#DCE3EA] pt-5">
                                    {feature.points.map((point) => (
                                        <div key={point} className="flex items-center gap-3 text-sm text-[#263445]">
                                            <FaCircleCheck className="shrink-0 text-[#00A6A6]" />
                                            {point}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-y border-[#DCE3EA] bg-white px-6 py-20 lg:px-10">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                    <div>
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                            One Centralized Platform
                        </span>
                        <h2 className="mt-4 text-3xl font-bold leading-tight text-[#142B3B] sm:text-4xl">
                            Your energy infrastructure, connected in one place
                        </h2>
                        <p className="mt-6 leading-8 text-[#8493A3]">
                            EnergyZenson provides a unified view of connected energy infrastructure. Access important information about your energy network, transformers and electricity meters without switching between separate monitoring systems.
                        </p>
                        <a
                            href="/monitoring"
                            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#142B3B] px-7 py-4 text-sm font-semibold text-white hover:bg-[#1D4056]"
                        >
                            View Monitoring
                            <FaArrowRight />
                        </a>
                    </div>

                    <div className="rounded-2xl border border-[#DCE3EA] bg-[#F7F9FC] p-6 sm:p-8">
                        <div className="space-y-4">
                            {[
                                { icon: <FaTowerBroadcast />, title: 'Energy Network', description: 'Centralized infrastructure visibility' },
                                { icon: <FaBuilding />, title: 'Transformers', description: 'Transformer information and status' },
                                { icon: <FaPlug />, title: 'Electricity Meters', description: 'Connected meter readings and details' },
                                { icon: <FaChartLine />, title: 'EnergyZenson', description: 'Monitoring and analytics platform' }
                            ].map((item, index) => (
                                <div key={item.title}>
                                    <div className="flex items-center gap-4 rounded-xl border border-[#DCE3EA] bg-white p-5">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-[#142B3B]">{item.title}</h3>
                                            <p className="mt-1 text-sm text-[#8493A3]">{item.description}</p>
                                        </div>
                                        <FaCircleCheck className="ml-auto shrink-0 text-[#00A6A6]" />
                                    </div>
                                    {index !== 3 && (
                                        <div className="ml-10 h-4 w-px bg-[#00A6A6]" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 lg:px-10">
                <div className="mx-auto max-w-7xl rounded-2xl bg-[#142B3B] px-7 py-14 text-center sm:px-12">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-[#00C2B2]">
                        <FaBolt />
                    </div>
                    <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
                        Get a clearer view of your energy infrastructure
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#C3D0D9]">
                        Explore EnergyZenson and discover a centralized approach to energy monitoring and management.
                    </p>
                    <a
                        href="/contact-us"
                        className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#00A6A6] px-8 py-4 text-sm font-semibold text-white hover:bg-[#008F91]"
                    >
                        Contact Us
                        <FaArrowRight />
                    </a>
                </div>
            </section>
        </div>
    )
}

export default Features