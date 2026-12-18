import React, { useState } from 'react'
import {
    FaBolt,
    FaChartLine,
    FaGaugeHigh,
    FaShieldHalved,
    FaArrowRight,
} from 'react-icons/fa6'
import { Link, useNavigate } from 'react-router-dom'

import useForm from '../../hooks/useForm'
import Toast from '../../component/Toast/Toast'
import DefaultInput from '../../component/Form/DefaultInput'
import DefaultButton from '../../component/Buttons/DefaultButton'
import API from '../../services/api'
import { signIn } from '../../services/auth'
import { useAuth } from '../../context/AuthContext'

const Login = () => {
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const navigate = useNavigate()
    const { login } = useAuth()

    const { values, handleChange } = useForm({
        email: '',
        password: '',
    })

    const headleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await signIn(values)
            
            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message,
                })

                login(res.accessToken, res.refreshToken)
                
                setTimeout(() => {
                    navigate('/dashboard', { replace: true })
                    window.location.reload()
                }, 3000)
            }
        }
        catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message,
            })
            
            // console.log(err.response?.data?.message)
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#F4F8FA]">
            {toast && (
                <div className="fixed right-5 top-5 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className="grid min-h-screen lg:grid-cols-2">
                <section className="relative flex flex-col justify-between overflow-hidden bg-[#EAF3F5] px-7 py-10 sm:px-12 lg:px-16 xl:px-20">
                    <div className="absolute -right-24 top-32 h-80 w-80 rounded-full border border-[#00A6A6]/10"></div>
                    <div className="absolute -right-12 top-44 h-56 w-56 rounded-full border border-[#00A6A6]/10"></div>
                    <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-[#00A6A6]/10"></div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#00A6A6] shadow-sm">
                                <FaBolt className="text-2xl" />
                            </div>

                            <div>
                                <h1 className="text-xl font-extrabold tracking-tight text-[#142B3B]">
                                    EnergyZenson
                                </h1>
                                <p className="text-[10px] font-bold tracking-[0.18em] text-[#8493A3]">
                                    ENERGY MONITORING SYSTEM
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 my-16 max-w-xl lg:my-0">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00A6A6]/20 bg-white/70 px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#00A6A6]"></span>
                            <span className="text-xs font-bold tracking-wide text-[#287C80]">
                                SMART ENERGY MANAGEMENT
                            </span>
                        </div>

                        <h2 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#142B3B] sm:text-5xl xl:text-6xl">
                            Take control of your
                            <span className="block text-[#00A6A6]">
                                energy future.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-md text-base leading-8 text-[#647789]">
                            Monitor energy consumption, understand performance,
                            and make smarter decisions with one connected platform.
                        </p>

                        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border border-white bg-white/80 p-5">
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                    <FaChartLine className="text-lg" />
                                </div>
                                <h3 className="text-sm font-bold text-[#263445]">
                                    Energy Analytics
                                </h3>
                                <p className="mt-2 text-xs leading-6 text-[#8493A3]">
                                    Understand consumption patterns and energy usage.
                                </p>
                            </div>

                            <div className="rounded-xl border border-white bg-white/80 p-5">
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3F5] text-[#00A6A6]">
                                    <FaGaugeHigh className="text-lg" />
                                </div>
                                <h3 className="text-sm font-bold text-[#263445]">
                                    Live Monitoring
                                </h3>
                                <p className="mt-2 text-xs leading-6 text-[#8493A3]">
                                    Keep track of your energy system performance.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 flex items-center gap-2 text-xs font-medium text-[#8493A3]">
                        <FaShieldHalved className="text-[#00A6A6]" />
                        Secure energy management platform
                    </div>
                </section>

                <section className="flex items-center justify-center bg-white px-6 py-14 sm:px-12 lg:px-16">
                    <div className="w-full max-w-md">
                        <div className="mb-10">
                            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3F5] text-[#00A6A6]">
                                <FaBolt className="text-2xl" />
                            </div>

                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                                Account Access
                            </p>

                            <h2 className="text-3xl font-extrabold tracking-tight text-[#142B3B] sm:text-4xl">
                                Welcome back
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-[#8493A3]">
                                Sign in to your EnergyZenson account to continue.
                            </p>
                        </div>

                        <form onSubmit={headleLogin} className="space-y-5">
                            <DefaultInput
                                label="Email Address"
                                type="email"
                                name="email"
                                value={values.email}
                                onChange={handleChange}
                                placeholder="Enter your email address"
                                required
                            />

                            <DefaultInput
                                label="Password"
                                type="password"
                                name="password"
                                value={values.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                            />

                            <div className="-mt-1 flex justify-end">
                                <Link
                                    to="/forgot-password"
                                    className="text-xs font-semibold text-[#00A6A6] hover:text-[#142B3B]"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="pt-2">
                                <DefaultButton
                                    type="submit"
                                    disabled={loading}
                                    label={
                                        loading
                                            ? 'Signing in...'
                                            : (
                                                <span className="flex items-center justify-center gap-3">
                                                    Sign In
                                                    <FaArrowRight className="text-xs" />
                                                </span>
                                            )
                                    }
                                />
                            </div>
                        </form>

                        <div className="mt-8 flex items-center gap-3">
                            <div className="h-px flex-1 bg-[#E8EDF1]"></div>
                            <span className="text-xs font-medium text-[#A0ACB7]">
                                NEW TO ENERGYZENSON?
                            </span>
                            <div className="h-px flex-1 bg-[#E8EDF1]"></div>
                        </div>

                        <div className="mt-6 text-center">
                            <Link
                                to="/registation"
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCE3EA] bg-white px-6 py-3 text-sm font-semibold text-[#142B3B] hover:border-[#00A6A6] hover:bg-[#EAF3F5]"
                            >
                                Create an account
                                <FaArrowRight className="text-xs text-[#00A6A6]" />
                            </Link>
                        </div>

                        <div className="mt-10 border-t border-[#E8EDF1] pt-6">
                            <div className="flex items-center justify-center gap-2 text-xs text-[#8493A3]">
                                <FaShieldHalved className="text-[#00A6A6]" />
                                Your account and data are protected.
                            </div>
                        </div>

                        <p className="mt-8 text-center text-xs text-[#A0ACB7]">
                            © {new Date().getFullYear()} EnergyZenson. All rights reserved.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Login