import React, { useEffect, useState } from 'react'
import useForm from '../../../../hooks/useForm'
import CheckBox from '../../../../component/Form/CheckBox'
import DateInput from '../../../../component/Form/DateInput'
import DefaultInput from '../../../../component/Form/DefaultInput'
import DefaultButton from '../../../../component/Buttons/DefaultButton'
import TextAreaInput from '../../../../component/Form/TextAreaInput'
import Dropdown from '../../../../component/Form/Dropdown'
import TimeInput from '../../../../component/Form/TimeInput'
import Toast from '../../../../component/Toast/Toast'
import { createPolicy, fetchPermissions } from '../../../../services/superadmin'

const getCurrentDateTime = () => {
    const now = new Date()
    const offset = now.getTimezoneOffset() * 60000
    return new Date(now.getTime() - offset).toISOString().slice(0, 16)
}

const CreatePolicy = () => {
    const [currentDateTime] = useState(getCurrentDateTime())
    const [permissions, setPermissions] = useState([])
    const [loadingPermissions, setLoadingPermissions] = useState(true)

    const { values, handleChange } = useForm({
        name: '',
        description: '',
        effect: 'ALLOW',
        permissionId: '',
        resourceType: '',
        resourceID: '',
        scopeType: '',
        scopeID: '',
        priority: 0,
        isActive: true,
        validFrom: currentDateTime,
        validUntil: '',
        startDate: '',
        endDate: '',
        startTime: '',
        endTime: '',
        timezone: 'Asia/Colombo',
    })

    const [daysOfWeek, setDaysOfWeek] = useState([])
    const [conditions, setConditions] = useState([])
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    useEffect(() => {
        const loadPermissions = async () => {
            try {
                setLoadingPermissions(true)

                const response = await fetchPermissions()

                setPermissions(response?.result || [])
            } catch (err) {
                const message = err.response?.data?.message

                setToast({
                    success: false,
                    message: Array.isArray(message)
                        ? message.join(', ')
                        : message || 'Failed to fetch permissions.',
                })
            } finally {
                setLoadingPermissions(false)
            }
        }

        loadPermissions()
    }, [])

    const permissionOptions = permissions.map(permission => ({
        value: permission._id,
        label: permission.name,
    }))

    const resourceOptions = [
        'BRANCH',
        'PROFILE',
        'NOTIFICATION',
        'USER',
        'ROLE',
        'PERMISSION',
        'SESSION',
        'SETTINGS',
        'AUDIT_LOG',
        'ENERGY'
    ].map(item => ({
        value: item,
        label: item.replaceAll('_', ' '),
    }))

    const scopeOptions = [
        'GLOBAL',
        'USER',
        'ROLE',
        'RESOURCE',
    ].map(item => ({
        value: item,
        label: item.replaceAll('_', ' '),
    }))

    const effectOptions = [
        { value: 'ALLOW', label: 'ALLOW' },
        { value: 'DENY', label: 'DENY' },
    ]

    const operatorOptions = [
        'EQUALS',
        'NOT_EQUALS',
        'IN',
        'NOT_IN',
        'GREATER_THAN',
        'GREATER_THAN_OR_EQUAL',
        'LESS_THAN',
        'LESS_THAN_OR_EQUAL',
        'EXISTS',
    ].map(item => ({
        value: item,
        label: item.replaceAll('_', ' '),
    }))

    const weekDays = [
        { label: 'Sunday', value: 0 },
        { label: 'Monday', value: 1 },
        { label: 'Tuesday', value: 2 },
        { label: 'Wednesday', value: 3 },
        { label: 'Thursday', value: 4 },
        { label: 'Friday', value: 5 },
        { label: 'Saturday', value: 6 },
    ]

    const handleDayChange = (day) => {
        setDaysOfWeek(prev =>
            prev.includes(day)
                ? prev.filter(item => item !== day)
                : [...prev, day].sort((a, b) => a - b)
        )
    }

    const addCondition = () => {
        setConditions(prev => [
            ...prev,
            {
                attribute: '',
                operator: 'EQUALS',
                value: '',
            },
        ])
    }

    const updateCondition = (index, field, value) => {
        setConditions(prev =>
            prev.map((condition, i) =>
                i === index
                    ? { ...condition, [field]: value }
                    : condition
            )
        )
    }

    const removeCondition = (index) => {
        setConditions(prev => prev.filter((_, i) => i !== index))
    }

    const buildPayload = () => {
        const payload = {
            name: values.name.trim(),
            description: values.description.trim(),
            effect: values.effect,
            permissionId: values.permissionId,
            resourceType: values.resourceType,
            scopeType: values.scopeType,
            policyValues: {
                daysOfWeek,
                timezone: values.timezone,
            },
            conditions: conditions.map(condition => {
                let conditionValue = condition.value

                if (condition.value !== '') {
                    try {
                        conditionValue = JSON.parse(condition.value)
                    } catch {
                        conditionValue = condition.value
                    }
                }

                return {
                    attribute: condition.attribute.trim(),
                    operator: condition.operator,
                    ...(condition.operator !== 'EXISTS'
                        ? { value: conditionValue }
                        : {}),
                }
            }),
            priority: Number(values.priority),
            isActive: values.isActive,
            validFrom: new Date(values.validFrom).toISOString(),
        }

        if (values.resourceID.trim()) {
            payload.resourceID = values.resourceID.trim()
        }

        if (values.scopeID.trim()) {
            payload.scopeID = values.scopeID.trim()
        }

        if (values.startDate) {
            payload.policyValues.startDate = values.startDate
        }

        if (values.endDate) {
            payload.policyValues.endDate = values.endDate
        }

        if (values.startTime) {
            payload.policyValues.startTime = values.startTime
        }

        if (values.endTime) {
            payload.policyValues.endTime = values.endTime
        }

        if (values.validUntil) {
            payload.validUntil = new Date(
                `${values.validUntil}T23:59:59`
            ).toISOString()
        }

        return payload
    }

    const handleReset = () => {
        window.location.reload()
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (loading) return

        setToast(null)

        if (!values.name.trim()) {
            setToast({
                success: false,
                message: 'Policy name is required.',
            })
            return
        }

        if (!values.permissionId) {
            setToast({
                success: false,
                message: 'Please select a permission.',
            })
            return
        }

        if (!values.resourceType || !values.scopeType) {
            setToast({
                success: false,
                message: 'Please select resource type and scope type.',
            })
            return
        }

        if (
            (values.resourceID &&
                !/^[0-9a-fA-F]{24}$/.test(values.resourceID)) ||
            (values.scopeID &&
                !/^[0-9a-fA-F]{24}$/.test(values.scopeID))
        ) {
            setToast({
                success: false,
                message: 'Resource ID and Scope ID must be valid MongoDB ObjectIds.',
            })
            return
        }

        if (
            values.startDate &&
            values.endDate &&
            values.startDate > values.endDate
        ) {
            setToast({
                success: false,
                message: 'End date cannot be before start date.',
            })
            return
        }

        if (
            values.validUntil &&
            new Date(`${values.validUntil}T23:59:59`) <
            new Date(values.validFrom)
        ) {
            setToast({
                success: false,
                message: 'Valid Until cannot be before Valid From.',
            })
            return
        }

        if (
            conditions.some(condition =>
                !condition.attribute.trim() ||
                !condition.operator ||
                (condition.operator !== 'EXISTS' && condition.value === '')
            )
        ) {
            setToast({
                success: false,
                message: 'Please complete all policy conditions.',
            })
            return
        }

        try {
            setLoading(true)

            const response = await createPolicy(buildPayload())

            setToast({
                success: true,
                message: response?.message || 'Policy created successfully.',
            })

            setTimeout(() => {
                window.location.reload()
            }, 3000)

        } catch (err) {
            const message = err.response?.data?.message

            setToast({
                success: false,
                message: Array.isArray(message)
                    ? message.join(', ')
                    : message || 'Failed to create policy.',
            })
        } finally {
            setLoading(false)
        }
    }

    const sectionClass =
        'rounded-xl border border-[#DCE3EA] bg-white p-6'

    const headingClass =
        'mb-5 text-lg font-semibold text-[#142B3B]'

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

            <div className={sectionClass}>
                <h1 className="text-2xl font-semibold text-[#142B3B]">
                    Create Policy
                </h1>

                <p className="mt-1 text-sm text-[#8493A3]">
                    Configure access control policies and conditions.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-6">

                <div className={sectionClass}>
                    <h2 className={headingClass}>
                        Policy Information
                    </h2>

                    <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                        <DefaultInput
                            label="Policy Name"
                            name="name"
                            value={values.name}
                            onChange={handleChange}
                            placeholder="Enter policy name"
                            required
                        />

                        <Dropdown
                            label="Policy Effect"
                            name="effect"
                            value={values.effect}
                            onChange={handleChange}
                            options={effectOptions}
                            required
                        />

                        <div className="sm:col-span-2">
                            <TextAreaInput
                                label="Description"
                                name="description"
                                value={values.description}
                                onChange={handleChange}
                                placeholder="Describe this policy..."
                                rows={4}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <Dropdown
                                label="Permission"
                                name="permissionId"
                                value={values.permissionId}
                                onChange={handleChange}
                                options={permissionOptions}
                                placeholder={
                                    loadingPermissions
                                        ? 'Loading permissions...'
                                        : 'Select permission'
                                }
                                required
                            />
                        </div>

                        <DefaultInput
                            label="Priority"
                            name="priority"
                            type="number"
                            value={values.priority}
                            onChange={handleChange}
                            placeholder="0"
                        />

                        <div>
                            <CheckBox
                                label="Active Policy"
                                name="isActive"
                                checked={values.isActive}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                <div className={sectionClass}>
                    <h2 className={headingClass}>
                        Resource Configuration
                    </h2>

                    <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                        <Dropdown
                            label="Resource Type"
                            name="resourceType"
                            value={values.resourceType}
                            onChange={handleChange}
                            options={resourceOptions}
                            required
                        />
                    </div>
                </div>

                <div className={sectionClass}>
                    <h2 className={headingClass}>
                        Policy Scope
                    </h2>

                    <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                        <Dropdown
                            label="Scope Type"
                            name="scopeType"
                            value={values.scopeType}
                            onChange={handleChange}
                            options={scopeOptions}
                            required
                        />
                    </div>
                </div>

                <div className={sectionClass}>
                    <h2 className={headingClass}>
                        Policy Values
                    </h2>

                    <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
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
                            minDate={values.startDate}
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

                        <div className="sm:col-span-2">
                            <DefaultInput
                                label="Timezone"
                                name="timezone"
                                value={values.timezone}
                                onChange={handleChange}
                                placeholder="Asia/Colombo"
                            />
                        </div>
                    </div>

                    <div className="mt-5">
                        <h3 className="mb-4 text-xs font-semibold text-[#263445]">
                            Days of Week
                        </h3>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {weekDays.map(day => (
                                <CheckBox
                                    key={day.value}
                                    label={day.label}
                                    name={`day-${day.value}`}
                                    checked={daysOfWeek.includes(day.value)}
                                    onChange={() => handleDayChange(day.value)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div className={sectionClass}>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-semibold text-[#142B3B]">
                                Policy Conditions
                            </h2>

                            <p className="mt-1 text-sm text-[#8493A3]">
                                Add attribute-based conditions.
                            </p>
                        </div>

                        <DefaultButton
                            type="button"
                            label="+ Add Condition"
                            onClick={addCondition}
                        />
                    </div>

                    {conditions.length === 0 && (
                        <div className="rounded-lg bg-[#EAF3F5] p-5 text-center text-sm text-[#8493A3]">
                            No conditions added.
                        </div>
                    )}

                    <div className="space-y-4">
                        {conditions.map((condition, index) => (
                            <div
                                key={index}
                                className="rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] p-4"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="font-semibold text-[#142B3B]">
                                        Condition {index + 1}
                                    </h3>

                                    <DefaultButton
                                        type="button"
                                        label="Remove"
                                        onClick={() => removeCondition(index)}
                                    />
                                </div>

                                <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                                    <DefaultInput
                                        label="Attribute"
                                        name={`attribute-${index}`}
                                        value={condition.attribute}
                                        onChange={e =>
                                            updateCondition(
                                                index,
                                                'attribute',
                                                e.target.value
                                            )
                                        }
                                        placeholder="subject.role"
                                        required
                                    />

                                    <Dropdown
                                        label="Operator"
                                        name={`operator-${index}`}
                                        value={condition.operator}
                                        onChange={e =>
                                            updateCondition(
                                                index,
                                                'operator',
                                                e.target.value
                                            )
                                        }
                                        options={operatorOptions}
                                        required
                                    />

                                    {condition.operator !== 'EXISTS' && (
                                        <div className="sm:col-span-2">
                                            <DefaultInput
                                                label="Value"
                                                name={`value-${index}`}
                                                value={condition.value}
                                                onChange={e =>
                                                    updateCondition(
                                                        index,
                                                        'value',
                                                        e.target.value
                                                    )
                                                }
                                                placeholder='Example: STAFF, 10, true, ["ADMIN","STAFF"]'
                                                required
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={sectionClass}>
                    <h2 className={headingClass}>
                        Policy Validity
                    </h2>

                    <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                        <DefaultInput
                            label="Valid From"
                            name="validFrom"
                            type="datetime-local"
                            value={values.validFrom}
                            disabled
                        />

                        <DateInput
                            label="Valid Until (Optional)"
                            name="validUntil"
                            value={values.validUntil}
                            onChange={handleChange}
                            minDate={values.validFrom.slice(0, 10)}
                        />
                    </div>
                </div>

                <div className="flex flex-col-reverse justify-end gap-3 rounded-xl border border-[#DCE3EA] bg-white p-6 sm:flex-row">
                    <DefaultButton
                        type="button"
                        label="Reset"
                        onClick={handleReset}
                        disabled={loading}
                    />

                    <DefaultButton
                        type="submit"
                        label={loading ? 'Creating Policy...' : 'Create Policy'}
                        disabled={loading || loadingPermissions}
                        loading={loading}
                    />
                </div>

            </form>
        </div>
    )
}

export default CreatePolicy