import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { FaBolt, FaCircleCheck, FaCircleXmark, FaEnvelopeCircleCheck } from 'react-icons/fa6'
import { verfyEmail } from '../../services/auth'

const VerifyEmail = () => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()

    const token = searchParams.get('token')

    const [msg, setMsg] = useState('')
    const [loading, setLoading] = useState(true)
    const [success, setSuccess] = useState(false)
    const [countdown, setCountdown] = useState(3)

    useEffect(() => {
        const verifyToken = async () => {
            if (!token) {
                setMsg('Invalid verification link.')
                setSuccess(false)
                setLoading(false)
                return
            }

            try {
                const res = await verfyEmail(token)

                setSuccess(res?.success === true)
                setMsg(res?.message || 'Email verification completed.')
            } catch (error) {
                setSuccess(error.response?.data?.success === true)
                setMsg(error.response?.data?.message || 'Email verification failed.')
            } finally {
                setLoading(false)
            }
        }

        verifyToken()
    }, [token])

    useEffect(() => {
        if (loading) return

        if (countdown === 0) {
            navigate('/sign-in', { replace: true })
            return
        }

        const timer = setTimeout(() => {
            setCountdown((prev) => prev - 1)
        }, 3000)

        return () => clearTimeout(timer)
    }, [loading, countdown, navigate])

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F7F9FC] px-4 py-10 sm:px-6">

            <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#DCE3EA] bg-white">

                <div className="relative overflow-hidden bg-[#142B3B] px-7 py-9 sm:px-10 sm:py-10">

                    <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full border-[30px] border-white/5" />

                    <div className="absolute -bottom-24 -left-20 h-52 w-52 rounded-full border-[35px] border-[#00A6A6]/10" />

                    <div className="relative z-10 flex items-center gap-4">

                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#00A6A6]/40 bg-white/10">
                            <FaBolt className="text-2xl text-[#00C2B2]" />
                        </div>

                        <div>
                            <p className="text-xl font-black tracking-tight text-white">
                                EnergyZenson
                            </p>

                            <p className="mt-1 text-xs font-medium text-[#C3D0D9]">
                                Smart Energy Monitoring Platform
                            </p>
                        </div>

                    </div>

                </div>

                <div className="px-7 py-10 text-center sm:px-10 sm:py-12">

                    {loading ? (
                        <>
                            <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#EAF3F5]">
                                <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DCE3EA] border-t-[#00A6A6]" />
                            </div>

                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                                Account Verification
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl">
                                Verifying Email
                            </h1>

                            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#8493A3]">
                                Please wait while we verify your email address and activate your EnergyZenson account.
                            </p>

                            <div className="mx-auto mt-8 flex items-center justify-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#DCE3EA]" />
                                <span className="h-1.5 w-10 rounded-full bg-[#00A6A6]" />
                                <span className="h-1.5 w-1.5 rounded-full bg-[#DCE3EA]" />
                            </div>
                        </>
                    ) : (
                        <>
                            <div className={`mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl ${success
                                    ? 'bg-[#EAF3F5] text-[#00A6A6]'
                                    : 'bg-[#F1F3F6] text-[#142B3B]'
                                }`}>
                                {success ? (
                                    <FaCircleCheck className="text-4xl" />
                                ) : (
                                    <FaCircleXmark className="text-4xl" />
                                )}
                            </div>

                            <p className={`mb-3 text-xs font-bold uppercase tracking-[0.2em] ${success ? 'text-[#00A6A6]' : 'text-[#8493A3]'
                                }`}>
                                {success ? 'Verification Complete' : 'Account Verification'}
                            </p>

                            <h1 className={`text-3xl font-bold tracking-tight sm:text-4xl ${success ? 'text-[#142B3B]' : 'text-[#263445]'
                                }`}>
                                {success ? 'Email Verified' : 'Verification Failed'}
                            </h1>

                            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#8493A3]">
                                {msg}
                            </p>

                            <div className="mt-8 rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] px-5 py-6">

                                <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#263445]">
                                    <FaEnvelopeCircleCheck className="text-[#00A6A6]" />
                                    Redirecting to login in
                                </div>

                                <div className="mt-3 text-5xl font-black tabular-nums text-[#142B3B]">
                                    {countdown}
                                </div>

                                <p className="mt-1 text-xs font-medium text-[#8493A3]">
                                    seconds
                                </p>

                            </div>

                            <div className="mx-auto mt-8 flex items-center justify-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#DCE3EA]" />
                                <span className="h-1.5 w-10 rounded-full bg-[#00A6A6]" />
                                <span className="h-1.5 w-1.5 rounded-full bg-[#DCE3EA]" />
                            </div>
                        </>
                    )}

                </div>

                <div className="border-t border-[#DCE3EA] px-6 py-5 text-center">
                    <p className="text-xs font-medium text-[#8493A3]">
                        EnergyZenson | Smart Energy Monitoring
                    </p>
                </div>

            </div>

        </div>
    )
}

export default VerifyEmail