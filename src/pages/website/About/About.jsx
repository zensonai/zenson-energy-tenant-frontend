import React from 'react'
import {
    FaBolt,
    FaChartLine,
    FaGaugeHigh,
    FaShieldHalved,
    FaArrowRight,
    FaBuilding,
    FaLightbulb,
    FaPlug,
    FaBullseye,
    FaEye,
    FaCircleCheck,
    FaLeaf,
} from 'react-icons/fa6'

const About = () => {
    const features = [
        {
            id: 1,
            icon: <FaGaugeHigh />,
            title: 'Real-Time Monitoring',
            description:
                'Monitor electricity consumption and energy performance through a centralized monitoring platform.',
        },
        {
            id: 2,
            icon: <FaChartLine />,
            title: 'Energy Analytics',
            description:
                'Understand consumption patterns through structured energy data and performance insights.',
        },
        {
            id: 3,
            icon: <FaShieldHalved />,
            title: 'Reliable Monitoring',
            description:
                'Keep track of monitoring devices, connection conditions, and energy measurement information.',
        },
        {
            id: 4,
            icon: <FaLightbulb />,
            title: 'Smarter Decisions',
            description:
                'Use meaningful energy information to identify opportunities for better energy management.',
        },
        {
            id: 5,
            icon: <FaPlug />,
            title: 'Connected Infrastructure',
            description:
                'Bring meters, transformers, and monitoring information together in one connected environment.',
        },
        {
            id: 6,
            icon: <FaLeaf />,
            title: 'Energy Optimization',
            description:
                'Support responsible energy usage by making consumption information easier to understand.',
        },
    ]

    const steps = [
        {
            number: '01',
            title: 'Connect',
            description:
                'Connect energy monitoring devices and infrastructure to the EnergyZenson platform.',
        },
        {
            number: '02',
            title: 'Collect',
            description:
                'Collect electricity readings and monitoring information from connected equipment.',
        },
        {
            number: '03',
            title: 'Analyze',
            description:
                'Organize energy information into meaningful performance data and consumption insights.',
        },
        {
            number: '04',
            title: 'Optimize',
            description:
                'Use the available information to make informed energy management decisions.',
        },
    ]

    return (
        <div className="w-full overflow-hidden bg-white text-[#263445]">

            <section className="relative overflow-hidden bg-[#F7F9FC]">
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#DCE3EA]" />
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#DCE3EA]" />
                <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#EAF3F5]" />

                <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-16 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-28">
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#CFE5E7] bg-white px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#00A6A6]" />
                            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#00A6A6]">
                                About EnergyZenson
                            </span>
                        </div>

                        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-[#142B3B] sm:text-5xl lg:text-6xl">
                            A smarter way to
                            <span className="text-[#00A6A6]"> understand </span>
                            and manage energy.
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-[#718096]">
                            EnergyZenson is an energy monitoring platform
                            designed to bring electricity consumption,
                            infrastructure monitoring, and performance
                            information into one connected environment.
                            We make energy information easier to monitor,
                            understand, and use.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <a
                                href="/features"
                                className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#142B3B] px-7 py-4 text-sm font-bold text-white hover:bg-[#1D4056]"
                            >
                                Explore Features
                                <FaArrowRight />
                            </a>

                            <a
                                href="/contact-us"
                                className="inline-flex items-center justify-center gap-3 rounded-lg border border-[#DCE3EA] bg-white px-7 py-4 text-sm font-bold text-[#142B3B] hover:border-[#00A6A6] hover:text-[#00A6A6]"
                            >
                                Contact Us
                            </a>
                        </div>

                        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#DCE3EA] pt-7">
                            <div className="flex items-center gap-2 text-sm font-semibold text-[#647789]">
                                <FaCircleCheck className="text-[#00A6A6]" />
                                Centralized Monitoring
                            </div>
                            <div className="flex items-center gap-2 text-sm font-semibold text-[#647789]">
                                <FaCircleCheck className="text-[#00A6A6]" />
                                Data-Driven Insights
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-xl">
                        <div className="absolute -inset-5 rounded-[2rem] border border-[#DCE3EA]" />

                        <div className="relative overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white p-6 shadow-[0_20px_60px_rgba(20,43,59,0.08)] sm:p-8">
                            <div className="flex items-center justify-between border-b border-[#E8EDF1] pb-6">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#8493A3]">
                                        EnergyZenson Platform
                                    </p>
                                    <h3 className="mt-2 text-xl font-extrabold text-[#142B3B]">
                                        Energy Overview
                                    </h3>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3F5] text-[#00A6A6]">
                                    <FaBolt className="text-2xl" />
                                </div>
                            </div>

                            <div className="mt-7 grid grid-cols-2 gap-4">
                                <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-5">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                        <FaGaugeHigh />
                                    </div>
                                    <p className="mt-5 text-xs font-semibold text-[#8493A3]">
                                        Energy Monitoring
                                    </p>
                                    <p className="mt-2 text-lg font-extrabold text-[#142B3B]">
                                        Centralized
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-5">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                        <FaChartLine />
                                    </div>
                                    <p className="mt-5 text-xs font-semibold text-[#8493A3]">
                                        Data Analysis
                                    </p>
                                    <p className="mt-2 text-lg font-extrabold text-[#142B3B]">
                                        Insights
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 rounded-xl border border-[#DCE3EA] p-5">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold text-[#142B3B]">
                                            Connected Energy Infrastructure
                                        </p>
                                        <p className="mt-1 text-xs text-[#8493A3]">
                                            A unified monitoring environment
                                        </p>
                                    </div>
                                    <FaShieldHalved className="text-xl text-[#00A6A6]" />
                                </div>

                                <div className="mt-6 flex items-center justify-between gap-2">
                                    {[
                                        { icon: <FaBuilding />, label: 'Transformer' },
                                        { icon: <FaPlug />, label: 'Meters' },
                                        { icon: <FaChartLine />, label: 'Analytics' },
                                    ].map((item, index) => (
                                        <React.Fragment key={index}>
                                            <div className="flex flex-1 flex-col items-center gap-3 rounded-lg bg-[#F7F9FC] px-2 py-4">
                                                <span className="text-xl text-[#00A6A6]">
                                                    {item.icon}
                                                </span>
                                                <span className="text-center text-[10px] font-bold text-[#647789]">
                                                    {item.label}
                                                </span>
                                            </div>

                                            {index !== 2 && (
                                                <FaArrowRight className="shrink-0 text-xs text-[#A5B8C8]" />
                                            )}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#EAF3F5] p-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#00A6A6]">
                                    <FaLightbulb />
                                </div>
                                <p className="text-xs font-medium leading-6 text-[#526B7C]">
                                    Turning energy information into better
                                    management decisions.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
                    <div>
                        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00A6A6]">
                            Who We Are
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142B3B] sm:text-4xl">
                            Bringing energy infrastructure and information together.
                        </h2>

                        <p className="mt-6 text-sm leading-8 text-[#718096]">
                            EnergyZenson provides a centralized environment
                            for monitoring electricity usage and connected
                            energy infrastructure. Instead of treating
                            monitoring information as isolated data, the
                            platform brings important energy information
                            together to provide a clearer understanding of
                            system performance.
                        </p>

                        <p className="mt-4 text-sm leading-8 text-[#718096]">
                            From electricity meter readings to transformer
                            monitoring and consumption analysis, the platform
                            is designed to make energy management more
                            accessible, organized, and informative.
                        </p>

                        <a
                            href="/how-works"
                            className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#00A6A6] hover:text-[#142B3B]"
                        >
                            Discover How It Works
                            <FaArrowRight />
                        </a>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="rounded-2xl border border-[#DCE3EA] bg-[#F7F9FC] p-7">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#00A6A6]">
                                <FaBullseye className="text-xl" />
                            </div>
                            <h3 className="mt-6 text-xl font-extrabold text-[#142B3B]">
                                Our Mission
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#718096]">
                                To make energy monitoring more accessible
                                through connected technology, meaningful
                                information, and smarter energy management.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#DCE3EA] bg-[#F7F9FC] p-7">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#00A6A6]">
                                <FaEye className="text-xl" />
                            </div>
                            <h3 className="mt-6 text-xl font-extrabold text-[#142B3B]">
                                Our Vision
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#718096]">
                                To support a smarter energy future where
                                reliable monitoring and informed decisions
                                help improve energy management.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#F7F9FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                <div className="mx-auto max-w-[1280px]">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00A6A6]">
                            What We Offer
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold text-[#142B3B] sm:text-4xl">
                            Everything connected to smarter energy monitoring.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#718096]">
                            A collection of capabilities designed to help
                            organizations understand and manage their energy
                            infrastructure more effectively.
                        </p>
                    </div>

                    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => (
                            <div
                                key={feature.id}
                                className="group rounded-2xl border border-[#DCE3EA] bg-white p-7 hover:border-[#00A6A6]"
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

                                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#00A6A6]">
                                    <FaCircleCheck />
                                    Platform Capability
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                <div className="mx-auto max-w-[1280px]">
                    <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-2">
                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00A6A6]">
                                Our Process
                            </p>

                            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#142B3B] sm:text-4xl">
                                From electricity readings to meaningful insights.
                            </h2>
                        </div>

                        <p className="text-sm leading-7 text-[#718096]">
                            EnergyZenson brings the key stages of energy
                            monitoring into one structured process, helping
                            users move from collected information to better
                            energy management decisions.
                        </p>
                    </div>

                    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <div
                                key={step.number}
                                className="relative rounded-2xl border border-[#DCE3EA] bg-white p-7"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-extrabold text-[#00A6A6]">
                                        {step.number}
                                    </span>

                                    {index !== 3 && (
                                        <FaArrowRight className="hidden text-[#A5B8C8] lg:block" />
                                    )}
                                </div>

                                <h3 className="mt-8 text-xl font-extrabold text-[#142B3B]">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#718096]">
                                    {step.description}
                                </p>
                            </div>
                        ))}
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
                            Make better decisions with better energy information.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#718096]">
                            Discover how EnergyZenson can help you monitor
                            electricity consumption and understand your
                            energy infrastructure.
                        </p>
                    </div>

                    <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                        <a
                            href="/monitoring"
                            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#142B3B] px-7 py-4 text-sm font-bold text-white hover:bg-[#1D4056]"
                        >
                            Monitor Energy
                            <FaArrowRight />
                        </a>

                        <a
                            href="/contact-us"
                            className="inline-flex items-center justify-center rounded-lg border border-[#DCE3EA] px-7 py-4 text-sm font-bold text-[#142B3B] hover:border-[#00A6A6] hover:text-[#00A6A6]"
                        >
                            Get in Touch
                        </a>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default About