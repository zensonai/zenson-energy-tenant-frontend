import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    FaBolt,
    FaLock,
    FaShieldHalved,
    FaChartLine,
    FaArrowRight,
    FaEnvelope,
} from 'react-icons/fa6'
import useForm from '../../hooks/useForm'
import DefaultInput from '../../component/Form/DefaultInput'
import DefaultButton from '../../component/Buttons/DefaultButton'
import Toast from '../../component/Toast/Toast'
import { forgetPassword } from '../../services/auth'

const ForgetPassword = () => {
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    const { values, handleChange } = useForm({
        email: '',
    })

    const headleForgetPassword = async (e) => {
        e.preventDefault()

        if (!values.email) {
            setToast({
                success: false,
                message: 'Please enter your email address',
            })
            return
        }

        setLoading(true)

        try {
            const res = await forgetPassword(values)

            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message,
                })
                setTimeout(() => {
                    navigate('/sign-in', { replace: true })
                }, 3000)
            }
        } catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message,
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#F7F9FC]">
            {toast && (
                <div className="fixed right-8 top-20 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
                <div className="relative hidden flex-col justify-between overflow-hidden bg-[#142B3B] p-12 lg:flex xl:p-16">
                    <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
                    <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-white/10" />

                    <div className="relative z-10 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00A6A6] text-white">
                            <FaBolt className="text-2xl" />
                        </div>

                        <div>
                            <h1 className="text-xl font-extrabold tracking-tight text-white">
                                EnergyZenson
                            </h1>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                                Energy Monitoring System
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 max-w-xl">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-[#00C2B2]">
                            <FaLock className="text-3xl" />
                        </div>

                        <h2 className="text-4xl font-extrabold leading-tight text-white xl:text-5xl">
                            Recover your account securely.
                        </h2>

                        <p className="mt-6 max-w-lg text-base leading-8 text-white/65">
                            Forgot your password? Don't worry. Start the
                            account recovery process and get back to managing
                            your energy monitoring system.
                        </p>

                        <div className="mt-10 space-y-5">
                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#00C2B2]">
                                    <FaChartLine className="text-lg" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">
                                        Energy Insights
                                    </p>
                                    <p className="mt-1 text-xs text-white/55">
                                        Keep track of your energy performance.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#00C2B2]">
                                    <FaShieldHalved className="text-lg" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">
                                        Secure Recovery
                                    </p>
                                    <p className="mt-1 text-xs text-white/55">
                                        Protect your account with secure access.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="relative z-10 text-xs font-medium tracking-wide text-white/40">
                        Monitor. Analyze. Optimize.
                    </p>
                </div>

                <div className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-12">
                    <div className="w-full max-w-xl">
                        <div className="mb-10 flex items-center gap-3 lg:hidden">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#142B3B] text-[#00C2B2]">
                                <FaBolt className="text-xl" />
                            </div>

                            <div>
                                <h1 className="text-lg font-extrabold text-[#142B3B]">
                                    EnergyZenson
                                </h1>
                                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#8493A3]">
                                    Energy Monitoring System
                                </p>
                            </div>
                        </div>

                        <div className="mb-8">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF3F5] text-[#00A6A6]">
                                <FaLock className="text-2xl" />
                            </div>

                            <h2 className="text-3xl font-extrabold tracking-tight text-[#142B3B]">
                                Forgot your password?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-[#8493A3]">
                                Enter your registered email address to start
                                recovering your account.
                            </p>
                        </div>

                        <form onSubmit={headleForgetPassword} className="space-y-5">
                            <DefaultInput
                                label="Email Address"
                                name="email"
                                type="email"
                                placeholder="Enter your registered email"
                                value={values.email}
                                onChange={handleChange}
                            />

                            <div className="pt-2">
                                <DefaultButton
                                    type="submit"
                                    disabled={loading}
                                    label={
                                        <span className="flex items-center justify-center gap-3">
                                            {loading ? 'Processing...' : 'Recover Password'}
                                            {!loading && <FaArrowRight />}
                                        </span>
                                    }
                                />
                            </div>
                        </form>

                        <div className="mt-8 border-t border-[#DCE3EA] pt-6 text-center">
                            <p className="text-sm text-[#718096]">
                                Remember your password?{' '}
                                <Link
                                    to="/sign-in"
                                    className="font-bold text-[#00A6A6] hover:text-[#142B3B]"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </div>

                        <p className="mt-8 text-center text-xs text-[#A0AAB5]">
                            © {new Date().getFullYear()} EnergyZenson. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ForgetPassword