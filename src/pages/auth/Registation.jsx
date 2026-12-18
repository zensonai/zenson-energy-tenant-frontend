import React, { useState } from 'react'
import { Link, replace, useNavigate } from 'react-router-dom'
import {
    FaBolt,
    FaUserPlus,
    FaShieldHalved,
    FaChartLine,
    FaArrowRight,
} from 'react-icons/fa6'
import useForm from '../../hooks/useForm'
import DefaultInput from '../../component/Form/DefaultInput'
import DefaultButton from '../../component/Buttons/DefaultButton'
import Toast from '../../component/Toast/Toast'
import { registation } from '../../services/auth'

const Registation = () => {
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const navigate = useNavigate()

    const { values, handleChange } = useForm({
        email: '',
        password: '',
        confirmPassword: '',
    })

    const headleRegistation = async (e) => {
        e.preventDefault()

        if (!values.password) {
            setToast({
                success: false,
                message: 'Please enter your password',
            })
            return
        }

        if (!values.confirmPassword) {
            setToast({
                success: false,
                message: 'Please confirm your password',
            })
            return
        }

        if (values.password !== values.confirmPassword) {
            setToast({
                success: false,
                message: 'Password and confirm password do not match',
            })
            return
        }

        setLoading(true)
        try {
            const res = await registation({ email: values.email, password: values.password })
            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message,
                })
                setTimeout(() => {
                    navigate('/sign-in', { replace: true })
                }, 3000)
            }
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message,
            })
        }
        finally {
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
                            <FaUserPlus className="text-3xl" />
                        </div>

                        <h2 className="text-4xl font-extrabold leading-tight text-white xl:text-5xl">
                            Start managing your energy smarter.
                        </h2>

                        <p className="mt-6 max-w-lg text-base leading-8 text-white/65">
                            Create your account and access a connected energy
                            monitoring platform designed to help you monitor
                            consumption, understand performance, and make
                            informed decisions.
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
                                        Understand your energy consumption.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#00C2B2]">
                                    <FaShieldHalved className="text-lg" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">
                                        Secure Access
                                    </p>
                                    <p className="mt-1 text-xs text-white/55">
                                        Access your monitoring environment securely.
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
                                <FaUserPlus className="text-2xl" />
                            </div>

                            <h2 className="text-3xl font-extrabold tracking-tight text-[#142B3B]">
                                Create your account
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-[#8493A3]">
                                Register to get started with EnergyZenson.
                            </p>
                        </div>

                        <form onSubmit={headleRegistation} className="space-y-5">
                            <DefaultInput
                                label="Email Address"
                                name="email"
                                type="email"
                                placeholder="Enter your email address"
                                value={values.email}
                                onChange={handleChange}
                            />

                            <DefaultInput
                                label="Password"
                                name="password"
                                type="password"
                                placeholder="Create a password"
                                value={values.password}
                                onChange={handleChange}
                            />

                            <DefaultInput
                                label="Confirm Password"
                                name="confirmPassword"
                                type="password"
                                placeholder="Confirm your password"
                                value={values.confirmPassword}
                                onChange={handleChange}
                            />

                            <div className="pt-2">
                                <DefaultButton
                                    type="submit"
                                    disabled={loading}
                                    label={
                                        <span className="flex items-center justify-center gap-3">
                                            {loading ? 'Creating Account...' : 'Create Account'}
                                            {!loading && <FaArrowRight />}
                                        </span>
                                    }
                                />
                            </div>
                        </form>

                        <div className="mt-8 border-t border-[#DCE3EA] pt-6 text-center">
                            <p className="text-sm text-[#718096]">
                                Already have an account?{' '}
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

export default Registation