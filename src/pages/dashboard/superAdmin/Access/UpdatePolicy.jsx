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
import {
    fetchPolicies,
    fetchPermissions,
    updatePolicy,
} from '../../../../services/superadmin'

const formatDate = (date) => {
    if (!date) return ''
    return new Date(date).toISOString().split('T')[0]
}

const formatDateTime = (date) => {
    if (!date) return ''

    const value = new Date(date)
    const offset = value.getTimezoneOffset() * 60000

    return new Date(value.getTime() - offset).toISOString().slice(0, 16)
}

const UpdatePolicy = () => {
    const [policies, setPolicies] = useState([])
    const [permissions, setPermissions] = useState([])
    const [selectedPolicy, setSelectedPolicy] = useState('')
    const [daysOfWeek, setDaysOfWeek] = useState([])
    const [conditions, setConditions] = useState([])
    const [loadingPolicies, setLoadingPolicies] = useState(true)
    const [loadingPermissions, setLoadingPermissions] = useState(true)
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    const { values, handleChange, setValues } = useForm({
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
        validFrom: '',
        validUntil: '',
        startDate: '',
        endDate: '',
        startTime: '',
        endTime: '',
        timezone: 'Asia/Colombo',
    })

    const resourceOptions = [
        'PROFILE',
        'NOTIFICATION',
        'USER',
        'ROLE',
        'PERMISSION',
        'SESSION',
        'SETTINGS',
        'AUDIT_LOG',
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

    useEffect(() => {
        const loadData = async () => {
            try {
                const [policyResponse, permissionResponse] = await Promise.all([
                    fetchPolicies(),
                    fetchPermissions(),
                ])

                setPolicies(policyResponse?.result || [])
                setPermissions(permissionResponse?.result || [])
            } catch (err) {
                const message = err.response?.data?.message

                setToast({
                    success: false,
                    message: Array.isArray(message)
                        ? message.join(', ')
                        : message || 'Failed to load policies.',
                })
            } finally {
                setLoadingPolicies(false)
                setLoadingPermissions(false)
            }
        }

        loadData()
    }, [])

    const policyOptions = policies.map(policy => ({
        value: policy._id,
        label: policy.name,
    }))

    const permissionOptions = permissions.map(permission => ({
        value: permission._id,
        label: permission.name,
    }))

    const handlePolicyChange = (e) => {
        const policyId = e.target.value
        setSelectedPolicy(policyId)

        const policy = policies.find(item => item._id === policyId)

        if (!policy) return

        setValues({
            name: policy.name || '',
            description: policy.description || '',
            effect: policy.effect || 'ALLOW',
            permissionId: policy.permissionId?._id || policy.permissionId || '',
            resourceType: policy.resourceType || '',
            resourceID: policy.resourceID || '',
            scopeType: policy.scopeType || '',
            scopeID: policy.scopeID || '',
            priority: policy.priority ?? 0,
            isActive: policy.isActive ?? true,
            validFrom: formatDateTime(policy.validFrom),
            validUntil: formatDate(policy.validUntil),
            startDate: formatDate(policy.policyValues?.startDate),
            endDate: formatDate(policy.policyValues?.endDate),
            startTime: policy.policyValues?.startTime || '',
            endTime: policy.policyValues?.endTime || '',
            timezone: policy.policyValues?.timezone || 'Asia/Colombo',
        })

        setDaysOfWeek(policy.policyValues?.daysOfWeek || [])

        setConditions(
            (policy.conditions || []).map(condition => ({
                attribute: condition.attribute || '',
                operator: condition.operator || 'EQUALS',
                value: condition.value === undefined
                    ? ''
                    : typeof condition.value === 'object'
                        ? JSON.stringify(condition.value)
                        : String(condition.value),
            }))
        )
    }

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
            resourceType: values.resourceType,
            resourceID: values.resourceID.trim() || null,
            scopeType: values.scopeType,
            scopeID: values.scopeID.trim() || null,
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
            validFrom: values.validFrom
                ? new Date(values.validFrom).toISOString()
                : null,
            validUntil: values.validUntil
                ? new Date(`${values.validUntil}T23:59:59`).toISOString()
                : null,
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

        return payload
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (loading || !selectedPolicy) return

        setToast(null)

        if (!values.name.trim()) {
            setToast({
                success: false,
                message: 'Policy name is required.',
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
            values.validFrom &&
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

            const response = await updatePolicy(
                selectedPolicy,
                buildPayload()
            )

            setToast({
                success: true,
                message: response?.message || 'Policy updated successfully.',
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
                    : message || 'Failed to update policy.',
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
                    Update Policy
                </h1>

                <p className="mt-1 text-sm text-[#8493A3]">
                    Select a policy to view and update its configuration.
                </p>

                <div className="mt-5">
                    <Dropdown
                        label="Select Policy"
                        name="selectedPolicy"
                        value={selectedPolicy}
                        onChange={handlePolicyChange}
                        options={policyOptions}
                        placeholder={
                            loadingPolicies
                                ? 'Loading policies...'
                                : 'Select a policy to update'
                        }
                        required
                    />
                </div>
            </div>

            {selectedPolicy && (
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

                            <DefaultInput
                                label="Resource ID"
                                name="resourceID"
                                value={values.resourceID}
                                onChange={handleChange}
                                placeholder="Enter Resource MongoDB ID"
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

                            <DefaultInput
                                label="Scope ID"
                                name="scopeID"
                                value={values.scopeID}
                                onChange={handleChange}
                                placeholder="Enter Scope MongoDB ID"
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
                                onChange={handleChange}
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
                            type="submit"
                            label={loading ? 'Updating Policy...' : 'Update Policy'}
                            disabled={loading}
                            loading={loading}
                        />
                    </div>
                </form>
            )}
        </div>
    )
}

export default UpdatePolicy