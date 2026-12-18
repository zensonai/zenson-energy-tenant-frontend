import React, { useState } from 'react'
import useForm from '../../../../hooks/useForm'
import CheckBox from '../../../../component/Form/CheckBox'
import DateInput from '../../../../component/Form/DateInput'
import DefaultInput from '../../../../component/Form/DefaultInput'
import DefaultButton from '../../../../component/Buttons/DefaultButton'
import TimeInput from '../../../../component/Form/TimeInput'
import Toast from '../../../../component/Toast/Toast'
import { createPermission } from '../../../../services/superadmin'


const CreatePermissions = () => {
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    const { values, handleChange } = useForm({
        name: '',
        startDate: '',
        endDate: '',
        startTime: '',
        endTime: '',
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        daysOfWeek: [],
        isActive: true,
        maxUses: '',
        requiresApproval: false,
    })

    const days = [
        { label: 'Monday', value: 1 },
        { label: 'Tuesday', value: 2 },
        { label: 'Wednesday', value: 3 },
        { label: 'Thursday', value: 4 },
        { label: 'Friday', value: 5 },
        { label: 'Saturday', value: 6 },
        { label: 'Sunday', value: 7 },
    ]

    const handleDayChange = (day, checked) => {
        const updatedDays = checked
            ? [...values.daysOfWeek, day]
            : values.daysOfWeek.filter(item => item !== day)

        handleChange({
            target: {
                name: 'daysOfWeek',
                value: updatedDays,
            },
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!values.name.trim()) {
            setToast({
                success: false,
                message: 'Permission name is required.',
            })
            return
        }

        if (values.startDate && values.endDate && values.endDate < values.startDate) {
            setToast({
                success: false,
                message: 'End date cannot be before start date.',
            })
            return
        }

        if (values.startTime && values.endTime && values.endTime <= values.startTime) {
            setToast({
                success: false,
                message: 'End time must be later than start time.',
            })
            return
        }

        if (values.maxUses !== '' && Number(values.maxUses) < 0) {
            setToast({
                success: false,
                message: 'Maximum uses cannot be negative.',
            })
            return
        }

        const payload = {
            name: values.name.trim(),
            timezone: values.timezone,
            isActive: values.isActive,
            requiresApproval: values.requiresApproval,
        }

        if (values.startDate) payload.startDate = values.startDate
        if (values.endDate) payload.endDate = values.endDate
        if (values.startTime) payload.startTime = values.startTime
        if (values.endTime) payload.endTime = values.endTime
        if (values.daysOfWeek.length > 0) payload.daysOfWeek = values.daysOfWeek
        if (values.maxUses !== '') payload.maxUses = Number(values.maxUses)

        try {
            setLoading(true)

            const response = await createPermission(payload)

            setToast({
                success: true,
                message: response?.message || 'Permission created successfully.',
            })

            setTimeout(() => {
                window.location.reload()
            }, 3000)
        } catch (err) {
            setToast({
                success: false,
                message: err.response?.data?.message || 'Failed to create permission.',
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full space-y-6">
            {toast && (
                <div className="fixed right-8 top-20 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div>
                <h2 className="text-2xl font-semibold text-[#142B3B]">
                    Create Permission
                </h2>
                <p className="mt-1 text-sm text-[#8493A3]">
                    Configure permission details and access restrictions.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-6 rounded-xl border border-[#DCE3EA] bg-white p-6">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <DefaultInput
                            label="Permission Name"
                            name="name"
                            value={values.name}
                            onChange={handleChange}
                            placeholder="Enter permission name"
                            required
                        />
                    </div>

                    <DateInput
                        label="Start Date"
                        name="startDate"
                        value={values.startDate}
                        onChange={handleChange}
                    />

                    <DateInput
                        label="End Date"
                        name="endDate"
                        value={values.endDate}
                        onChange={handleChange}
                    />

                    <TimeInput
                        label="Start Time"
                        name="startTime"
                        value={values.startTime}
                        onChange={handleChange}
                    />

                    <TimeInput
                        label="End Time"
                        name="endTime"
                        value={values.endTime}
                        onChange={handleChange}
                    />

                    <div className="md:col-span-2">
                        <DefaultInput
                            label="Timezone"
                            name="timezone"
                            value={values.timezone}
                            onChange={handleChange}
                            placeholder="Enter timezone"
                        />
                    </div>

                    <DefaultInput
                        label="Maximum Uses"
                        name="maxUses"
                        type="number"
                        value={values.maxUses}
                        onChange={handleChange}
                        placeholder="Leave empty for unlimited"
                    />
                </div>

                <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-[#142B3B]">
                        Days of Week
                    </h3>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {days.map(day => (
                            <CheckBox
                                key={day.value}
                                label={day.label}
                                checked={values.daysOfWeek.includes(day.value)}
                                onChange={(e) => handleDayChange(
                                    day.value,
                                    e.target.checked
                                )}
                            />
                        ))}
                    </div>
                </div>

                <div className="space-y-4 border-t border-[#DCE3EA] pt-5">
                    <CheckBox
                        label="Permission Active"
                        checked={values.isActive}
                        onChange={(e) => handleChange({
                            target: {
                                name: 'isActive',
                                value: e.target.checked,
                            },
                        })}
                    />

                    <CheckBox
                        label="Requires Approval"
                        checked={values.requiresApproval}
                        onChange={(e) => handleChange({
                            target: {
                                name: 'requiresApproval',
                                value: e.target.checked,
                            },
                        })}
                    />
                </div>

                <div className="flex flex-wrap justify-end gap-3 border-t border-[#DCE3EA] pt-5">
                    <DefaultButton
                        type="button"
                        label="Reset"
                    />

                    <DefaultButton
                        type="submit"
                        label="Create Permission"
                        disabled={loading}
                        loading={loading}
                    />
                </div>
            </form>
        </div>
    )
}

export default CreatePermissions