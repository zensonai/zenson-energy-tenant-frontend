import React, { useState } from 'react'
import Roles from './Roles'
import {
    FiUsers,
    FiShield,
    FiFileText,
    FiPlusCircle,
    FiClipboard,
    FiUserCheck,
    FiUserX,
    FiCheckCircle,
    FiInfo,
} from 'react-icons/fi'
import CreatePolicy from './CreatePolicy'
import CreatePermissions from './CreatePermissions'
import Permissions from './Permissions'
import Policies from './Policies'
import AssignPolicytoPermission from './AssignPolicytoPermission'
import AssignPerimssionToRole from './AssignPerimssionToRole'
import About from './About'
import UpdatePolicy from './UpdatePolicy'

const abacOptions = [
    {
        id: 'about',
        title: 'About Access Control',
        icon: FiInfo,
    },
    {
        id: 'roles',
        title: 'Roles',
        icon: FiUsers,
    },
    {
        id: 'permissions',
        title: 'Permissions',
        icon: FiShield,
    },
    {
        id: 'policies',
        title: 'Policies',
        icon: FiFileText,
    },
    {
        id: 'create_permission',
        title: 'Create Permission',
        icon: FiPlusCircle,
    },
    {
        id: 'create_policy',
        title: 'Create Policy',
        icon: FiClipboard,
    },
    {
        id: 'update_policy',
        title: 'Update Policy',
        icon: FiClipboard,
    },
    {
        id: 'assign_policy_permission',
        title: 'Assign Policy to Permission',
        icon: FiCheckCircle,
    },
    {
        id: 'assign_permission_to_role',
        title: 'Assign Permission to Role',
        icon: FiUserCheck,
    },
]

const Abacs = () => {
    const [currntvalue, setCurrentValue] = useState('roles')

    const headleClick = (value) => {
        setCurrentValue(value)
    }

    const renderContent = () => {
        if (currntvalue === 'about') {
            return (
                <About />
            )
        }
        if (currntvalue === 'roles') {
            return (
                <Roles />
            )
        }
        else if (currntvalue === 'permissions') {
            return (
                <Permissions />
            )
        }
        else if (currntvalue === 'policies') {
            return (
                <Policies />
            )
        }
        else if (currntvalue === 'create_permission') {
            return (
                <CreatePermissions />
            )
        }
        else if (currntvalue === 'create_policy') {
            return (
                <CreatePolicy />
            )
        }
        else if (currntvalue === 'update_policy') {
            return (
                <UpdatePolicy />
            )
        }
        else if (currntvalue === 'assign_policy_permission') {
            return (
                <AssignPolicytoPermission />
            )
        }
        else if (currntvalue === 'assign_permission_to_role') {
            return (
                <AssignPerimssionToRole />
            )
        }

        return null
    }

    return (
        <div className="w-full space-y-6">

            <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#142B3B]">
                    Access Control Management
                </h1>

                <p className="mt-1 text-sm text-[#8493A3]">
                    Manage roles and permissions across the UGRS platform.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

                <div className="lg:col-span-2">
                    <div className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-sm">

                        <div className="border-b border-[#DCE3EA] bg-[#F7F9FC] px-5 py-4">
                            <h2 className="text-xs font-black uppercase tracking-[0.15em] text-[#8493A3]">
                                Access Control
                            </h2>
                        </div>

                        <div className="space-y-1 p-3">
                            {
                                abacOptions.map((option, index) => {
                                    const Icon = option.icon

                                    return (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() => headleClick(option.id)}
                                            className={`group flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-all duration-200 ${currntvalue === option.id
                                                ? 'bg-[#142B3B] text-white shadow-md shadow-[#142B3B]/10'
                                                : 'text-[#526273] hover:bg-[#EAF3F5] hover:text-[#008C8C]'
                                                }`}
                                        >
                                            <Icon
                                                size={17}
                                                className="shrink-0"
                                            />

                                            <span className="text-sm font-semibold">
                                                {option.title}
                                            </span>

                                            {currntvalue === option.id && (
                                                <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-[#00C2B2]" />
                                            )}
                                        </button>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>

                <div className="min-w-0 lg:col-span-10">
                    <div className="min-h-[350px] rounded-xl border border-[#DCE3EA] bg-white p-5 shadow-sm sm:p-7">
                        {
                            renderContent()
                        }
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Abacs