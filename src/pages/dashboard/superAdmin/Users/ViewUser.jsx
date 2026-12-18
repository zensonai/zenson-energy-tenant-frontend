import React, { useState } from 'react'
import ViewUserData from './ViewUserData'
import UpdateUserData from './UpdateUserData'

const ViewUser = () => {
    const [currntselected, setCurrntSelected] = useState('user_data')

    const headleChangeValue = async (value) => {
        setCurrntSelected(value)
    }

    return (
        <div className="w-full min-w-0">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start">

                <div className="w-full overflow-hidden rounded-xl border border-[#DCE3EA] bg-white p-3 shadow-sm lg:sticky lg:top-5 lg:w-[220px] lg:shrink-0">

                    <div className="mb-4 border-b border-[#DCE3EA] px-3 pb-3">
                        <h3 className="text-sm font-bold text-[#142B3B]">
                            User Management
                        </h3>
                        <p className="mt-1 text-xs text-[#8493A3]">
                            Manage user information
                        </p>
                    </div>

                    <div className="space-y-1">

                        <p
                            onClick={() => headleChangeValue('user_data')}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                                currntselected === 'user_data'
                                    ? 'bg-[#142B3B] text-white shadow-md shadow-[#142B3B]/10'
                                    : 'text-[#526273] hover:bg-[#EAF3F5] hover:text-[#008C8C]'
                            }`}
                        >
                            <span className="h-2 w-2 shrink-0 rounded-full bg-current"></span>
                            User Data

                            {currntselected === 'user_data' && (
                                <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-[#00C2B2]" />
                            )}
                        </p>

                        <p
                            onClick={() => headleChangeValue('update_user')}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                                currntselected === 'update_user'
                                    ? 'bg-[#142B3B] text-white shadow-md shadow-[#142B3B]/10'
                                    : 'text-[#526273] hover:bg-[#EAF3F5] hover:text-[#008C8C]'
                            }`}
                        >
                            <span className="h-2 w-2 shrink-0 rounded-full bg-current"></span>
                            Update User Data

                            {currntselected === 'update_user' && (
                                <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-[#00C2B2]" />
                            )}
                        </p>

                    </div>

                </div>

                <div className="w-full min-w-0 flex-1">
                    {
                        currntselected === 'user_data' ? (
                            <ViewUserData />
                        ) : currntselected === 'update_user' ? (
                            <UpdateUserData />
                        ) : null
                    }
                </div>

            </div>
        </div>
    )
}

export default ViewUser