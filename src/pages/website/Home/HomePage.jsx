import React from 'react'
import {
    FaBolt,
    FaArrowRight,
    FaChartLine,
    FaGaugeHigh,
    FaShieldHalved,
    FaPlug,
    FaBuilding,
    FaLightbulb,
    FaCircleCheck,
    FaLeaf,
    FaNetworkWired,
    FaArrowTrendUp,
    FaDatabase,
    FaTowerBroadcast,
} from 'react-icons/fa6'

const HomePage = () => {
    const features = [
        {
            id: 1,
            icon: <FaGaugeHigh />,
            title: 'Real-Time Monitoring',
            description:
                'Monitor electricity consumption and energy readings through a centralized monitoring platform.',
        },
        {
            id: 2,
            icon: <FaChartLine />,
            title: 'Energy Analytics',
            description:
                'Understand energy consumption patterns and analyze performance using organized monitoring data.',
        },
        {
            id: 3,
            icon: <FaShieldHalved />,
            title: 'Infrastructure Monitoring',
            description:
                'Keep track of connected meters, transformers, and monitoring device conditions.',
        },
        {
            id: 4,
            icon: <FaLightbulb />,
            title: 'Smarter Decisions',
            description:
                'Turn energy information into useful insights to support better energy management.',
        },
        {
            id: 5,
            icon: <FaNetworkWired />,
            title: 'Connected Systems',
            description:
                'Bring energy infrastructure and monitoring information together in one environment.',
        },
        {
            id: 6,
            icon: <FaLeaf />,
            title: 'Energy Optimization',
            description:
                'Identify opportunities to improve energy usage through informed monitoring and analysis.',
        },
    ]

    const process = [
        {
            id: 1,
            number: '01',
            title: 'Connect',
            description:
                'Connect energy meters and infrastructure to the monitoring platform.',
            icon: <FaPlug />,
        },
        {
            id: 2,
            number: '02',
            title: 'Collect',
            description:
                'Gather electricity readings and monitoring information from connected devices.',
            icon: <FaDatabase />,
        },
        {
            id: 3,
            number: '03',
            title: 'Analyze',
            description:
                'Organize collected information into meaningful energy performance insights.',
            icon: <FaChartLine />,
        },
        {
            id: 4,
            number: '04',
            title: 'Optimize',
            description:
                'Use available insights to support better energy management decisions.',
            icon: <FaLightbulb />,
        },
    ]

    return (
        <div className="w-full overflow-hidden bg-white text-[#263445]">

            <section className="relative overflow-hidden bg-[#F7F9FC]">
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#DCE3EA]" />
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#DCE3EA]" />
                <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#EAF3F5]" />

                <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-16 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-28">

                    <div>
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#CFE5E7] bg-white px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#00A6A6]" />
                            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#00A6A6]">
                                Intelligent Energy Monitoring
                            </span>
                        </div>

                        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-[#142B3B] sm:text-5xl lg:text-6xl">
                            Take control of your
                            <span className="text-[#00A6A6]"> energy </span>
                            with smarter monitoring.
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-[#718096]">
                            EnergyZenson brings electricity consumption,
                            connected infrastructure, and energy performance
                            information together in one centralized platform.
                            Monitor your energy, understand your data, and
                            make informed decisions.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <a
                                href="/monitoring"
                                className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#142B3B] px-7 py-4 text-sm font-bold text-white hover:bg-[#1D4056]"
                            >
                                Explore Monitoring
                                <FaArrowRight />
                            </a>

                            <a
                                href="/about"
                                className="inline-flex items-center justify-center gap-3 rounded-lg border border-[#DCE3EA] bg-white px-7 py-4 text-sm font-bold text-[#142B3B] hover:border-[#00A6A6] hover:text-[#00A6A6]"
                            >
                                Discover EnergyZenson
                            </a>
                        </div>

                        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#DCE3EA] pt-7">
                            <div>
                                <div className="flex items-center gap-2 text-[#00A6A6]">
                                    <FaCircleCheck />
                                    <span className="text-sm font-bold text-[#142B3B]">
                                        Centralized Platform
                                    </span>
                                </div>
                                <p className="mt-2 text-xs leading-6 text-[#8493A3]">
                                    Energy information in one place.
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 text-[#00A6A6]">
                                    <FaCircleCheck />
                                    <span className="text-sm font-bold text-[#142B3B]">
                                        Data-Driven Insights
                                    </span>
                                </div>
                                <p className="mt-2 text-xs leading-6 text-[#8493A3]">
                                    Better visibility into energy usage.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-xl">
                        <div className="absolute -inset-5 rounded-[2rem] border border-[#DCE3EA]" />

                        <div className="relative overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white shadow-[0_20px_60px_rgba(20,43,59,0.08)]">

                            <div className="flex items-center justify-between border-b border-[#E8EDF1] px-6 py-5 sm:px-8">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8493A3]">
                                        EnergyZenson
                                    </p>
                                    <h3 className="mt-1 text-lg font-extrabold text-[#142B3B]">
                                        Monitoring Overview
                                    </h3>
                                </div>

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3F5] text-[#00A6A6]">
                                    <FaBolt className="text-xl" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 p-6 sm:p-8">
                                <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                        <FaGaugeHigh />
                                    </div>
                                    <p className="mt-4 text-xs font-semibold text-[#8493A3]">
                                        Energy Consumption
                                    </p>
                                    <p className="mt-2 text-lg font-extrabold text-[#142B3B]">
                                        Monitoring
                                    </p>
                                    <p className="mt-1 text-[10px] text-[#00A6A6]">
                                        Electricity readings
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                        <FaChartLine />
                                    </div>
                                    <p className="mt-4 text-xs font-semibold text-[#8493A3]">
                                        Performance
                                    </p>
                                    <p className="mt-2 text-lg font-extrabold text-[#142B3B]">
                                        Analytics
                                    </p>
                                    <p className="mt-1 text-[10px] text-[#00A6A6]">
                                        Consumption insights
                                    </p>
                                </div>
                            </div>

                            <div className="mx-6 rounded-xl border border-[#DCE3EA] p-5 sm:mx-8">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="text-sm font-extrabold text-[#142B3B]">
                                            Energy Performance
                                        </h4>
                                        <p className="mt-1 text-xs text-[#8493A3]">
                                            Illustrative monitoring visualization
                                        </p>
                                    </div>
                                    <FaArrowTrendUp className="text-xl text-[#00A6A6]" />
                                </div>

                                <div className="mt-6 flex h-32 items-end gap-3 border-b border-l border-[#DCE3EA] px-3">
                                    {[35, 55, 42, 75, 58, 88, 65, 95, 72, 83, 60, 90].map((height, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-1 items-end"
                                            style={{ height: '100%' }}
                                        >
                                            <div
                                                className="w-full rounded-t-sm bg-[#00A6A6]"
                                                style={{ height: `${height}%` }}
                                            />
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-3 flex justify-between text-[10px] font-medium text-[#8493A3]">
                                    <span>Period 01</span>
                                    <span>Period 06</span>
                                    <span>Period 12</span>
                                </div>
                            </div>

                            <div className="mx-6 my-5 flex items-center gap-3 rounded-xl bg-[#EAF3F5] p-4 sm:mx-8">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#00A6A6]">
                                    <FaLightbulb />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-[#142B3B]">
                                        Smarter Energy Management
                                    </p>
                                    <p className="mt-1 text-[10px] leading-5 text-[#718096]">
                                        Transforming energy data into useful information.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-7 -left-7 hidden items-center gap-3 rounded-xl border border-[#DCE3EA] bg-white p-4 shadow-[0_10px_30px_rgba(20,43,59,0.08)] sm:flex">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                <FaShieldHalved />
                            </div>
                            <div>
                                <p className="text-xs font-extrabold text-[#142B3B]">
                                    Connected Infrastructure
                                </p>
                                <p className="mt-1 text-[10px] text-[#8493A3]">
                                    Unified monitoring
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white px-6 py-16 sm:px-10 lg:px-16">
                <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 sm:grid-cols-3">
                    <div className="flex items-start gap-4 border-b border-[#DCE3EA] pb-6 sm:border-b-0 sm:border-r sm:pb-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-[#00A6A6]">
                            <FaBolt className="text-xl" />
                        </div>
                        <div>
                            <h3 className="font-extrabold text-[#142B3B]">
                                Energy Visibility
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-[#8493A3]">
                                Understand electricity consumption through
                                organized monitoring information.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 border-b border-[#DCE3EA] pb-6 sm:border-b-0 sm:border-r sm:px-6 sm:pb-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-[#00A6A6]">
                            <FaBuilding className="text-xl" />
                        </div>
                        <div>
                            <h3 className="font-extrabold text-[#142B3B]">
                                Infrastructure Insights
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-[#8493A3]">
                                Bring meters and transformer monitoring
                                information into one environment.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 sm:px-6">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-[#00A6A6]">
                            <FaChartLine className="text-xl" />
                        </div>
                        <div>
                            <h3 className="font-extrabold text-[#142B3B]">
                                Performance Analysis
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-[#8493A3]">
                                Make energy information easier to interpret
                                and use.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#F7F9FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                <div className="mx-auto max-w-[1280px]">
                    <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-2">
                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00A6A6]">
                                Platform Capabilities
                            </p>

                            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142B3B] sm:text-4xl">
                                Everything you need to understand your energy.
                            </h2>
                        </div>

                        <p className="text-sm leading-7 text-[#718096]">
                            EnergyZenson combines energy monitoring,
                            infrastructure visibility, and analytical
                            capabilities to provide a more complete
                            understanding of electricity usage.
                        </p>
                    </div>

                    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => (
                            <div
                                key={feature.id}
                                className="rounded-2xl border border-[#DCE3EA] bg-white p-7 hover:border-[#00A6A6]"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF3F5] text-2xl text-[#00A6A6]">
                                    {feature.icon}
                                </div>

                                <h3 className="mt-6 text-lg font-extrabold text-[#142B3B]">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#718096]">
                                    {feature.description}
                                </p>

                                <a
                                    href="/features"
                                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#00A6A6] hover:text-[#142B3B]"
                                >
                                    Explore Features
                                    <FaArrowRight />
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                <div className="mx-auto max-w-[1280px]">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00A6A6]">
                            How It Works
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142B3B] sm:text-4xl">
                            From energy readings to informed decisions.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#718096]">
                            A connected process that makes energy monitoring
                            easier to understand and manage.
                        </p>
                    </div>

                    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {process.map((item, index) => (
                            <div
                                key={item.id}
                                className="relative rounded-2xl border border-[#DCE3EA] bg-white p-7"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-extrabold text-[#00A6A6]">
                                        {item.number}
                                    </span>

                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3F5] text-lg text-[#00A6A6]">
                                        {item.icon}
                                    </div>
                                </div>

                                <h3 className="mt-8 text-xl font-extrabold text-[#142B3B]">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#718096]">
                                    {item.description}
                                </p>

                                {index !== 3 && (
                                    <FaArrowRight className="absolute -right-3 top-1/2 z-10 hidden text-sm text-[#00A6A6] lg:block" />
                                )}
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="bg-[#F7F9FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 lg:grid-cols-2">

                    <div>
                        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00A6A6]">
                            Connected Energy Infrastructure
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142B3B] sm:text-4xl">
                            One platform. A clearer view of your energy network.
                        </h2>

                        <p className="mt-6 text-sm leading-8 text-[#718096]">
                            EnergyZenson brings together different parts of
                            the energy monitoring environment, helping users
                            understand the relationship between electricity
                            meters, transformers, and collected energy data.
                        </p>

                        <div className="mt-8 space-y-5">
                            <div className="flex items-start gap-4">
                                <FaCircleCheck className="mt-1 shrink-0 text-[#00A6A6]" />
                                <div>
                                    <h4 className="text-sm font-bold text-[#142B3B]">
                                        Transformer Monitoring
                                    </h4>
                                    <p className="mt-1 text-sm leading-6 text-[#8493A3]">
                                        Organize and monitor connected transformer information.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <FaCircleCheck className="mt-1 shrink-0 text-[#00A6A6]" />
                                <div>
                                    <h4 className="text-sm font-bold text-[#142B3B]">
                                        Electricity Meter Monitoring
                                    </h4>
                                    <p className="mt-1 text-sm leading-6 text-[#8493A3]">
                                        Access electricity readings and meter status information.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <FaCircleCheck className="mt-1 shrink-0 text-[#00A6A6]" />
                                <div>
                                    <h4 className="text-sm font-bold text-[#142B3B]">
                                        Centralized Energy Information
                                    </h4>
                                    <p className="mt-1 text-sm leading-6 text-[#8493A3]">
                                        View connected monitoring information in one platform.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <a
                            href="/features"
                            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#142B3B] px-7 py-4 text-sm font-bold text-white hover:bg-[#1D4056]"
                        >
                            View Platform Features
                            <FaArrowRight />
                        </a>
                    </div>

                    <div className="rounded-2xl border border-[#DCE3EA] bg-white p-6 shadow-[0_15px_45px_rgba(20,43,59,0.06)] sm:p-8">
                        <div className="flex items-center justify-between border-b border-[#E8EDF1] pb-5">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8493A3]">
                                    Infrastructure Overview
                                </p>
                                <h3 className="mt-2 text-xl font-extrabold text-[#142B3B]">
                                    Connected Components
                                </h3>
                            </div>

                            <FaNetworkWired className="text-2xl text-[#00A6A6]" />
                        </div>

                        <div className="mt-8 flex flex-col items-center">
                            <div className="flex w-full max-w-xs items-center gap-4 rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-5">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                    <FaTowerBroadcast />
                                </div>
                                <div>
                                    <h4 className="text-sm font-extrabold text-[#142B3B]">
                                        Energy Network
                                    </h4>
                                    <p className="mt-1 text-xs text-[#8493A3]">
                                        Infrastructure layer
                                    </p>
                                </div>
                            </div>

                            <div className="h-10 w-px bg-[#A5B8C8]" />

                            <div className="flex w-full max-w-xs items-center gap-4 rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-5">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                    <FaBuilding />
                                </div>
                                <div>
                                    <h4 className="text-sm font-extrabold text-[#142B3B]">
                                        Transformers
                                    </h4>
                                    <p className="mt-1 text-xs text-[#8493A3]">
                                        Connected infrastructure
                                    </p>
                                </div>
                            </div>

                            <div className="h-10 w-px bg-[#A5B8C8]" />

                            <div className="flex w-full max-w-xs items-center gap-4 rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-5">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                    <FaPlug />
                                </div>
                                <div>
                                    <h4 className="text-sm font-extrabold text-[#142B3B]">
                                        Electricity Meters
                                    </h4>
                                    <p className="mt-1 text-xs text-[#8493A3]">
                                        Energy readings and status
                                    </p>
                                </div>
                            </div>

                            <div className="h-10 w-px bg-[#A5B8C8]" />

                            <div className="flex w-full max-w-xs items-center gap-4 rounded-xl border border-[#CFE5E7] bg-[#EAF3F5] p-5">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl text-[#00A6A6]">
                                    <FaChartLine />
                                </div>
                                <div>
                                    <h4 className="text-sm font-extrabold text-[#142B3B]">
                                        EnergyZenson Platform
                                    </h4>
                                    <p className="mt-1 text-xs text-[#718096]">
                                        Centralized monitoring and analysis
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#EAF3F5] px-6 py-20 sm:px-10 lg:px-16">
                <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-8 rounded-2xl border border-[#D5E5E8] bg-white p-8 sm:p-12 lg:flex-row lg:p-14">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#00A6A6]">
                            <FaBolt />
                            EnergyZenson
                        </div>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142B3B] sm:text-4xl">
                            Ready to see your energy from a different perspective?
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#718096]">
                            Explore the EnergyZenson platform and discover
                            a smarter way to monitor electricity consumption
                            and connected energy infrastructure.
                        </p>
                    </div>

                    <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                        <a
                            href="/monitoring"
                            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#142B3B] px-7 py-4 text-sm font-bold text-white hover:bg-[#1D4056]"
                        >
                            Open Monitoring
                            <FaArrowRight />
                        </a>

                        <a
                            href="/contact-us"
                            className="inline-flex items-center justify-center rounded-lg border border-[#DCE3EA] px-7 py-4 text-sm font-bold text-[#142B3B] hover:border-[#00A6A6] hover:text-[#00A6A6]"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default HomePage