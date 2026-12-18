import React, { useEffect, useState } from 'react'
import { FaClock } from 'react-icons/fa6'

const TimeCard = () => {
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date())
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    const hour = time.getHours()

    const greeting =
        hour < 12
            ? 'Good Morning'
            : hour < 18
                ? 'Good Afternoon'
                : 'Good Evening'

    const formattedTime = time.toLocaleTimeString('en-LK', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    })

    const formattedDate = time.toLocaleDateString('en-LK', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    })

    return (
        <div className="relative overflow-hidden rounded-2xl border border-[#DCEBF3] bg-gradient-to-r from-white via-[#F5FBFE] to-[#EAF8FC] shadow-sm">
            <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#0891B2]/10 blur-3xl" />
            <div className="absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-[#38BDF8]/10 blur-3xl" />

            <div className="relative px-5 py-6 sm:px-6">
                <div className="flex items-center gap-4">
                    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0891B2] to-[#0E7490] text-white shadow-lg shadow-cyan-900/10">
                        <FaClock className="text-2xl" />
                        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-white" />
                    </div>

                    <div className="min-w-0">
                        <div className="mb-1 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0891B2]" />
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0891B2]">
                                {greeting}
                            </p>
                        </div>

                        <h2 className="text-2xl font-bold tracking-tight text-[#153D57] tabular-nums sm:text-3xl">
                            {formattedTime}
                        </h2>

                        <p className="mt-1 text-xs text-[#7893A5]">
                            Local system time
                        </p>
                    </div>
                </div>

                <div className="mt-5 border-t border-[#DCEBF3] pt-4">
                    <p className="text-sm font-semibold text-[#153D57]">
                        {formattedDate}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                        </span>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                            Energy Monitoring System
                        </p>
                    </div>
                </div>
            </div>

            <div className="relative h-1 w-full bg-[#E2F0F6]">
                <div className="h-full w-1/3 rounded-r-full bg-gradient-to-r from-[#0891B2] to-[#38BDF8]" />
            </div>
        </div>
    )
}

export default TimeCard