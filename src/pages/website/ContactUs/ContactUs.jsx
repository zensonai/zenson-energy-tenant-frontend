import React, { useState } from 'react'
import {
    FaBolt,
    FaArrowRight,
    FaShieldHalved,
    FaEnvelope,
    FaPhone,
    FaLocationDot,
    FaClock,
    FaHeadset,
    FaCircleCheck
} from 'react-icons/fa6'


import useForm from '../../../hooks/useForm'
import DefaultInput from '../../../component/Form/DefaultInput'
import Dropdown from '../../../component/Form/Dropdown'
import DefaultButton from '../../../component/Buttons/DefaultButton'
import TextAreaInput from '../../../component/Form/TextAreaInput'

const ContactUs = () => {
    const [loading, setLoading] = useState(false)

    const { values, handleChange } = useForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        inquiryType: '',
        message: ''
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)

        console.log(values)

        setLoading(false)
    }

    return (
        <div className="min-h-screen bg-[#F7F9FC]">
            <section className="border-b border-[#DCE3EA] bg-white">
                <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
                    <div className="grid items-center gap-14 lg:grid-cols-2">
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DCE3EA] bg-[#EAF3F5] px-4 py-2 text-sm font-semibold text-[#142B3B]">
                                <FaBolt className="text-[#00A6A6]" />
                                EnergyZenson Platform
                            </div>

                            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-[#142B3B] sm:text-5xl lg:text-6xl">
                                Let's connect and discuss your energy needs
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-[#8493A3] sm:text-lg">
                                Have questions about EnergyZenson? Need assistance with energy monitoring, infrastructure management or platform capabilities? Our team is ready to hear from you.
                            </p>

                            <div className="mt-10 grid gap-5 sm:grid-cols-2">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                        <FaEnvelope />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#142B3B]">Email Support</h3>
                                        <p className="mt-1 text-sm leading-6 text-[#8493A3]">
                                            Contact us for general inquiries and assistance.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                        <FaHeadset />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#142B3B]">Technical Support</h3>
                                        <p className="mt-1 text-sm leading-6 text-[#8493A3]">
                                            Get assistance with platform and monitoring-related questions.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-[#DCE3EA] bg-[#F7F9FC] p-6 sm:p-8">
                            <div className="mb-7 border-b border-[#DCE3EA] pb-6">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3F5] text-xl text-[#00A6A6]">
                                    <FaEnvelope />
                                </div>

                                <h2 className="mt-5 text-2xl font-bold text-[#142B3B]">
                                    Get in touch
                                </h2>

                                <p className="mt-2 text-sm leading-7 text-[#8493A3]">
                                    Send us your inquiry and our team will be happy to assist you.
                                </p>
                            </div>

                            <div className="space-y-5">
                                <div className="flex items-center gap-4 rounded-xl border border-[#DCE3EA] bg-white p-4">
                                    <FaShieldHalved className="text-xl text-[#00A6A6]" />
                                    <div>
                                        <p className="text-sm font-semibold text-[#142B3B]">
                                            Secure Communication
                                        </p>
                                        <p className="mt-1 text-xs text-[#8493A3]">
                                            Your inquiry is handled with care.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 rounded-xl border border-[#DCE3EA] bg-white p-4">
                                    <FaClock className="text-xl text-[#00A6A6]" />
                                    <div>
                                        <p className="text-sm font-semibold text-[#142B3B]">
                                            Dedicated Assistance
                                        </p>
                                        <p className="mt-1 text-xs text-[#8493A3]">
                                            We're here to help with your energy monitoring needs.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 rounded-xl border border-[#DCE3EA] bg-white p-4">
                                    <FaCircleCheck className="text-xl text-[#00A6A6]" />
                                    <div>
                                        <p className="text-sm font-semibold text-[#142B3B]">
                                            EnergyZenson Platform
                                        </p>
                                        <p className="mt-1 text-xs text-[#8493A3]">
                                            One platform for connected energy monitoring.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 lg:px-10 lg:py-24">
                <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-3">
                    <div className="lg:col-span-1">
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                            Contact Information
                        </span>

                        <h2 className="mt-4 text-3xl font-bold leading-tight text-[#142B3B] sm:text-4xl">
                            We're ready to help you
                        </h2>

                        <p className="mt-5 leading-8 text-[#8493A3]">
                            Whether you need product information, technical assistance or want to explore our energy monitoring solutions, get in touch with our team.
                        </p>

                        <div className="mt-10 space-y-7">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-lg text-[#00A6A6]">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#142B3B]">Email Address</h3>
                                    <p className="mt-2 text-sm text-[#8493A3]">
                                        Send us your questions and inquiries.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-lg text-[#00A6A6]">
                                    <FaPhone />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#142B3B]">Phone Support</h3>
                                    <p className="mt-2 text-sm text-[#8493A3]">
                                        Contact our team for further assistance.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F5] text-lg text-[#00A6A6]">
                                    <FaLocationDot />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#142B3B]">Location</h3>
                                    <p className="mt-2 text-sm text-[#8493A3]">
                                        Sri Lanka
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#DCE3EA] bg-white p-6 shadow-sm sm:p-9 lg:col-span-2">
                        <div className="mb-8">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00A6A6]">
                                Send an Inquiry
                            </span>

                            <h2 className="mt-3 text-2xl font-bold text-[#142B3B] sm:text-3xl">
                                Contact our team
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-[#8493A3]">
                                Complete the form below with your details and inquiry.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="grid gap-x-6 sm:grid-cols-2">
                                <DefaultInput
                                    label="Full Name"
                                    name="name"
                                    value={values.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                />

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
                                    label="Phone Number"
                                    type="tel"
                                    name="phone"
                                    value={values.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                />

                                <Dropdown
                                    label="Inquiry Type"
                                    name="inquiryType"
                                    value={values.inquiryType}
                                    onChange={handleChange}
                                    required
                                    options={[
                                        { value: 'General Inquiry', label: 'General Inquiry' },
                                        { value: 'Technical Support', label: 'Technical Support' },
                                        { value: 'Energy Monitoring', label: 'Energy Monitoring' },
                                        { value: 'Infrastructure Monitoring', label: 'Infrastructure Monitoring' },
                                        { value: 'Business Partnership', label: 'Business Partnership' },
                                        { value: 'Other', label: 'Other' }
                                    ]}
                                />
                            </div>

                            <DefaultInput
                                label="Subject"
                                name="subject"
                                value={values.subject}
                                onChange={handleChange}
                                placeholder="Enter your inquiry subject"
                                required
                            />

                            <TextAreaInput
                                label="Message"
                                name="message"
                                value={values.message}
                                onChange={handleChange}
                                placeholder="Tell us how we can help you..."
                                rows={6}
                                required
                            />

                            <div className="mt-3 flex flex-col gap-5 border-t border-[#DCE3EA] pt-6 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-center gap-2 text-xs text-[#8493A3]">
                                    <FaShieldHalved className="shrink-0 text-[#00A6A6]" />
                                    Your information is kept secure.
                                </div>

                                <DefaultButton
                                    type="submit"
                                    disabled={loading}
                                    label={
                                        <span className="flex items-center justify-center gap-3">
                                            {loading ? 'Submitting...' : 'Submit Inquiry'}
                                            <FaArrowRight />
                                        </span>
                                    }
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            <section className="border-t border-[#DCE3EA] bg-white px-6 py-16 lg:px-10">
                <div className="mx-auto max-w-7xl rounded-2xl bg-[#142B3B] px-7 py-14 text-center sm:px-12">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-[#00C2B2]">
                        <FaBolt />
                    </div>

                    <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
                        Let's build a smarter energy future together
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#C3D0D9]">
                        Discover how EnergyZenson can help you monitor infrastructure, understand energy consumption and improve operational visibility.
                    </p>
                </div>
            </section>
        </div>
    )
}

export default ContactUs