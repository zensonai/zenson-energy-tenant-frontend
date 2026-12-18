
import React, { useEffect, useState } from 'react'
import { useAuth } from '../../../../context/AuthContext'
import { fetchLocationMaintenance, maintenanceTask } from '../../../../services/location'
import useForm from '../../../../hooks/useForm'
import TextAreaInput from '../../../../component/Form/TextAreaInput'
import Dropdown from '../../../../component/Form/Dropdown'
import DefaultButton from '../../../../component/Buttons/DefaultButton'
import Toast from '../../../../component/Toast/Toast'

const MaintenanceTask = () => {
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const [maintenance, setMaintenance] = useState([])
    const { auth } = useAuth()

    const { values, handleChange } = useForm({
        note: '',
        task: '',
    })

    const maintenanceTaskOptions = [
        { value: 'CREATED', label: 'Created' },
        { value: 'STARTED', label: 'Started' },
        { value: 'INSPECTION_NOTE', label: 'Inspection Note' },
        { value: 'METER_OFFLINE_TOGGLED', label: 'Meter Offline Toggled' },
        { value: 'PART_REPLACED', label: 'Part Replaced' },
        { value: 'COMPLETED', label: 'Completed' },
        { value: 'VERIFIED', label: 'Verified' },
        { value: 'REOPENED', label: 'Reopened' },
    ]

    const fetchlocationrequest = async () => {
        try {
            const res = await fetchLocationMaintenance()

            setMaintenance(
                (res.result || []).filter(
                    (item) =>
                        item.status === 'MAINTENANCE' &&
                        (item.requested_by?._id || item.requested_by) === auth?.user?.id
                )
            )
        }
        catch (err) {
            console.log("FETCH ERROR:", err)
        }
    }

    useEffect(() => {
        if (auth?.user?.id) {
            fetchlocationrequest()
        }
    }, [auth?.user?.id])

    const headleCreateMaintenanceTask = async (e) => {
        e.preventDefault()

        if (!maintenance[0]?._id) {
            setToast({
                success: false,
                message: "Maintenance request not found",
            })
            return
        }

        setLoading(true)

        try {
            const formData = {
                maintananceid: String(maintenance[0]._id),
                note: String(values.note),
                maintanance_type: values.task
            }

            const res = await maintenanceTask(formData)
            
            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message,
                })

                setTimeout(() => {
                    window.location.reload()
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
        <div className="w-full space-y-5 bg-[#F7F9FC]">
            {toast && (
                <div className="fixed right-5 top-5 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className="border-b border-[#DCE3EA] pb-4">
                <h1 className="text-2xl font-bold tracking-tight text-[#142B3B]">
                    Maintenance Info
                </h1>
                <p className="mt-1 text-sm text-[#526273]">
                    View maintenance request details and approval information.
                </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#DCE3EA] bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-[#DCE3EA] bg-[#F7F9FC] px-4 py-3">
                    <h3 className="text-base font-bold text-[#142B3B]">
                        Maintenance Overview
                    </h3>
                    <span className="rounded-full border border-[#DCE3EA] bg-[#EAF3F5] px-3 py-1 text-xs font-bold text-[#00A6A6]">
                        {maintenance[0]?.status}
                    </span>
                </div>

                <div className="space-y-4 p-4">
                    <div className="rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] px-4 py-3">
                        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#526273]">
                            Request Description
                        </p>
                        <p className="text-sm leading-6 text-[#142B3B]">
                            {maintenance[0]?.reqeustNote}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="rounded-lg border border-[#DCE3EA] p-3">
                            <p className="text-xs font-semibold text-[#526273]">
                                Location Admin Approval
                            </p>
                            <p className="mt-2 text-sm font-bold text-[#00A6A6]">
                                {maintenance[0]?.location_admin_approved === true ? "Location Admin Approve" : "No"}
                            </p>
                        </div>

                        <div className="rounded-lg border border-[#DCE3EA] p-3">
                            <p className="text-xs font-semibold text-[#526273]">
                                Super Admin Approval
                            </p>
                            <p className="mt-2 text-sm font-bold text-[#00A6A6]">
                                {maintenance[0]?.super_admin_apporved === true ? "Super Admin Approve" : "No"}
                            </p>
                        </div>

                        <div className="rounded-lg border border-[#DCE3EA] p-3">
                            <p className="text-xs font-semibold text-[#526273]">
                                Request Status
                            </p>
                            <p className="mt-2 text-sm font-bold text-[#142B3B]">
                                {maintenance[0]?.status}
                            </p>
                        </div>

                        <div className="rounded-lg border border-[#DCE3EA] p-3">
                            <p className="text-xs font-semibold text-[#526273]">
                                Location Admin Approved At
                            </p>
                            <p className="mt-2 text-sm font-medium text-[#142B3B]">
                                {maintenance[0]?.location_admin_approved_at
                                    ? new Date(maintenance[0].location_admin_approved_at).toLocaleString()
                                    : 'N/A'}
                            </p>
                        </div>

                        <div className="rounded-lg border border-[#DCE3EA] p-3">
                            <p className="text-xs font-semibold text-[#526273]">
                                Super Admin Approved At
                            </p>
                            <p className="mt-2 text-sm font-medium text-[#142B3B]">
                                {maintenance[0]?.super_admin_approved_at
                                    ? new Date(maintenance[0].super_admin_approved_at).toLocaleString()
                                    : 'N/A'}
                            </p>
                        </div>

                        <div className="rounded-lg border border-[#DCE3EA] p-3">
                            <p className="text-xs font-semibold text-[#526273]">
                                Requested By
                            </p>
                            <p className="mt-2 break-all text-sm font-medium text-[#142B3B]">
                                {maintenance[0]?.requested_by?.email}
                            </p>
                        </div>

                        <div className="rounded-lg border border-[#DCE3EA] p-3 sm:col-span-2 lg:col-span-3">
                            <p className="text-xs font-semibold text-[#526273]">
                                Location Name
                            </p>
                            <p className="mt-2 text-sm font-bold text-[#142B3B]">
                                {maintenance[0]?.locationID?.location_name}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <div className="rounded-lg bg-white p-4 shadow-lg">
                    <form onSubmit={headleCreateMaintenanceTask} method="post">
                        <div>
                            <TextAreaInput
                                label={"Task Note"}
                                value={values.note}
                                name={'note'}
                                placeholder='Task Note'
                                required
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <Dropdown
                                label={"Maintenance Task"}
                                name={"task"}
                                value={values.task}
                                required
                                onChange={handleChange}
                                options={maintenanceTaskOptions}
                            />
                        </div>

                        <div>
                            <DefaultButton
                                type='submit'
                                label={loading ? "Submitting Task..." : "Submit the Task"}
                                disabled={loading}
                            />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default MaintenanceTask
