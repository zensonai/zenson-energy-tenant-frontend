import React from 'react'
import {
    FiShield,
    FiLock,
    FiUsers,
    FiKey,
    FiFileText,
    FiLayers,
    FiCheckCircle,
    FiSettings,
    FiGitBranch,
    FiActivity
} from 'react-icons/fi'

const About = () => {
    const features = [
        {
            icon: FiUsers,
            title: 'Subject Management',
            description: 'Manage users and their attributes, which are used to determine whether they can access protected resources.'
        },
        {
            icon: FiLayers,
            title: 'Resource Management',
            description: 'Define and manage protected resources and control how users interact with them.'
        },
        {
            icon: FiFileText,
            title: 'Policy Management',
            description: 'Create and manage authorization policies using attributes, conditions, and access rules.'
        },
        {
            icon: FiGitBranch,
            title: 'Condition Evaluation',
            description: 'Evaluate policy conditions using operators and attribute values to determine access permissions.'
        },
        {
            icon: FiShield,
            title: 'Access Control',
            description: 'Apply ALLOW and DENY decisions based on policy evaluation and authorization rules.'
        },
        {
            icon: FiActivity,
            title: 'Policy Evaluation',
            description: 'Evaluate applicable policies and their priorities to determine the final access decision.'
        }
    ]

    const steps = [
        {
            number: '01',
            title: 'Subject',
            description: 'The user or entity requesting access.'
        },
        {
            number: '02',
            title: 'Resource',
            description: 'The protected resource the subject wants to access.'
        },
        {
            number: '03',
            title: 'Attributes',
            description: 'Collect relevant subject, resource, action, and environment attributes.'
        },
        {
            number: '04',
            title: 'Policy Evaluation',
            description: 'Evaluate policy conditions and applicable authorization rules.'
        },
        {
            number: '05',
            title: 'Access Decision',
            description: 'Return an ALLOW or DENY decision based on the policy evaluation.'
        }
    ]

    return (
        <div className="min-h-screen bg-[#F7F9FC] px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto w-full max-w-7xl space-y-10">

                <section className="relative overflow-hidden rounded-3xl bg-[#142B3B] px-6 py-14 text-white sm:px-12 lg:py-20">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/5" />
                    <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-black/10" />

                    <div className="relative z-10 max-w-3xl">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                            <FiShield className="text-4xl text-[#00C2B2]" />
                        </div>

                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#00C2B2]">
                            Access Control Management
                        </p>

                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                            Attribute-Based Access Control
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                            A centralized authorization system that controls access to resources
                            by evaluating attributes, conditions, and security policies.
                            It provides flexible and context-aware access decisions.
                        </p>
                    </div>
                </section>

                <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
                    <div>
                        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#00A6A6]">
                            About the System
                        </p>

                        <h2 className="text-3xl font-bold text-[#142B3B] sm:text-4xl">
                            What is ABAC?
                        </h2>

                        <p className="mt-5 leading-8 text-[#526273]">
                            Attribute-Based Access Control (ABAC) is an authorization
                            approach that determines whether access should be granted
                            or denied by evaluating attributes associated with the
                            subject, resource, requested action, and environment.
                        </p>

                        <p className="mt-4 leading-8 text-[#526273]">
                            Instead of relying only on predefined roles, ABAC uses
                            configurable policies and conditions to make flexible
                            access decisions. Administrators can define rules that
                            determine exactly when and under what circumstances
                            a user can access a resource.
                        </p>
                    </div>

                    <div className="rounded-3xl border border-[#DCE3EA] bg-white p-7 shadow-sm sm:p-9">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3F5]">
                            <FiLock className="text-3xl text-[#00A6A6]" />
                        </div>

                        <h3 className="text-xl font-bold text-[#142B3B]">
                            Context-Aware Authorization
                        </h3>

                        <p className="mt-3 leading-7 text-[#526273]">
                            Access decisions can depend on multiple factors, including
                            user attributes, resource attributes, requested actions,
                            time restrictions, and other policy conditions.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                            {['Subject', 'Resource', 'Action', 'Environment'].map(item => (
                                <span
                                    key={item}
                                    className="rounded-full bg-[#EAF3F5] px-4 py-2 text-sm font-semibold text-[#008C8C]"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                <section>
                    <div className="mb-7">
                        <p className="text-sm font-bold uppercase tracking-widest text-[#00A6A6]">
                            System Capabilities
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-[#142B3B]">
                            Core Features
                        </h2>

                        <p className="mt-3 max-w-2xl leading-7 text-[#526273]">
                            The system provides the essential components required
                            to configure, manage, and evaluate attribute-based
                            authorization policies.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature, index) => {
                            const Icon = feature.icon

                            return (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-[#DCE3EA] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3F5]">
                                        <Icon className="text-2xl text-[#00A6A6]" />
                                    </div>

                                    <h3 className="text-lg font-bold text-[#142B3B]">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#526273]">
                                        {feature.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section className="rounded-3xl border border-[#DCE3EA] bg-white p-7 sm:p-10">
                    <div className="mb-8">
                        <p className="text-sm font-bold uppercase tracking-widest text-[#00A6A6]">
                            Authorization Workflow
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-[#142B3B]">
                            How ABAC Works
                        </h2>

                        <p className="mt-3 leading-7 text-[#526273]">
                            Every access request passes through an authorization
                            process that evaluates relevant attributes and policies
                            before producing an access decision.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {steps.map((step, index) => (
                            <div
                                key={step.number}
                                className="relative rounded-2xl bg-[#EAF3F5] p-5"
                            >
                                <span className="text-sm font-bold text-[#00A6A6]">
                                    STEP {step.number}
                                </span>

                                <h3 className="mt-4 text-lg font-bold text-[#142B3B]">
                                    {step.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#526273]">
                                    {step.description}
                                </p>

                                {index !== steps.length - 1 && (
                                    <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
                                        <FiCheckCircle className="rounded-full bg-white text-xl text-[#00A6A6]" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-3xl bg-[#142B3B] p-8 text-white">
                        <FiKey className="text-3xl text-[#00C2B2]" />

                        <h3 className="mt-5 text-2xl font-bold">
                            ALLOW
                        </h3>

                        <p className="mt-3 leading-7 text-white/80">
                            Access is granted when the applicable authorization
                            policies permit the requested action and their
                            required conditions are satisfied.
                        </p>
                    </div>

                    <div className="rounded-3xl border border-[#DCE3EA] bg-white p-8">
                        <FiLock className="text-3xl text-[#00A6A6]" />

                        <h3 className="mt-5 text-2xl font-bold text-[#142B3B]">
                            DENY
                        </h3>

                        <p className="mt-3 leading-7 text-[#526273]">
                            Access is rejected when an applicable policy denies
                            the request or the authorization rules do not permit
                            the requested action.
                        </p>
                    </div>
                </section>

                <section className="rounded-3xl border border-[#DCE3EA] bg-white p-8 sm:p-10">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3F5]">
                            <FiSettings className="text-3xl text-[#00A6A6]" />
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-[#142B3B]">
                                Flexible Policy Administration
                            </h2>

                            <p className="mt-3 leading-7 text-[#526273]">
                                Administrators can configure authorization policies,
                                define attribute conditions, set policy priorities,
                                manage validity periods, and control how access
                                decisions are evaluated.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="rounded-3xl bg-[#142B3B] px-6 py-12 text-center text-white sm:px-12">
                    <FiShield className="mx-auto text-4xl text-[#00C2B2]" />

                    <h2 className="mt-5 text-3xl font-bold">
                        Secure. Flexible. Attribute-Driven.
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/80">
                        A policy-driven authorization approach designed to provide
                        controlled, consistent, and context-aware access to protected
                        resources.
                    </p>
                </section>

            </div>
        </div>
    )
}

export default About