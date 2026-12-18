import React, { useState } from 'react'
import UpdatePassword from './UpdatePassword'
import AuditLogs from './AuditLogs'

const settingsOptions = [
    {
        id: 'update_password',
        title: 'Update Password',
    },
    {
        id: 'login_security',
        title: 'Login & Security',
    },
    {
        id: 'system_space',
        title: 'Storage Usage',
    },
]

const SettingsPage = () => {
    const [currntselection, setCurrntSelection] = useState('update_password')

    const headleUpdateSelection = (select_value) => {
        setCurrntSelection(select_value)
    }

    const renderContent = () => {
        if (currntselection === 'update_password') {
            return <UpdatePassword />
        }
        else if (currntselection === 'login_security') {
            return <AuditLogs />
        }
        else if (currntselection === 'system_space') {
            return (
                <div>
                    <h2 className="text-xl font-bold text-[#142B3B]">
                        Stroge Usage
                    </h2>
                </div>
            )
        }

        return null
    }

    return (
        <div className="w-full space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#142B3B]">
                    Settings
                </h1>
                <p className="mt-1 text-sm text-[#8493A3]">
                    Manage your account preferences and security.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

                <div className="lg:col-span-2">
                    <div className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-sm">

                        <div className="border-b border-[#DCE3EA] bg-[#F7F9FC] px-5 py-4">
                            <h2 className="text-xs font-black uppercase tracking-[0.15em] text-[#8493A3]">
                                Account Settings
                            </h2>
                        </div>

                        <div className="space-y-1 p-3">
                            {settingsOptions.map((option) => (
                                <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => headleUpdateSelection(option.id)}
                                    className={`group flex w-full items-center rounded-lg px-4 py-3 text-left transition-all duration-200 ${currntselection === option.id
                                        ? 'bg-[#142B3B] text-white shadow-md shadow-[#142B3B]/10'
                                        : 'text-[#526273] hover:bg-[#EAF3F5] hover:text-[#008C8C]'
                                        }`}
                                >
                                    <span className="text-sm font-semibold">
                                        {option.title}
                                    </span>

                                    {currntselection === option.id && (
                                        <span className="ml-auto h-2 w-2 rounded-full bg-[#00C2B2]" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-10">
                    <div className="min-h-[350px] rounded-xl border border-[#DCE3EA] bg-white p-5 shadow-sm sm:p-7">
                        {renderContent()}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default SettingsPage