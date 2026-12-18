import React, { useEffect, useState } from 'react'
import useForm from '../../../../hooks/useForm'
import DefaultButton from '../../../../component/Buttons/DefaultButton'
import Dropdown from '../../../../component/Form/Dropdown'
import Toast from '../../../../component/Toast/Toast'
import {
    fetchPermissions,
    fetchPolicies,
    assignPolicytoPermission
} from '../../../../services/superadmin'

const AssignPolicytoPermission = () => {
    const [permissions, setPermissions] = useState([])
    const [policies, setPolicies] = useState([])
    const [loadingData, setLoadingData] = useState(true)
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    const { values, handleChange, setValues } = useForm({
        permissionID: '',
        policyID: '',
    })

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoadingData(true)

                const [permissionResponse, policyResponse] = await Promise.all([
                    fetchPermissions(),
                    fetchPolicies()
                ])

                setPermissions(permissionResponse?.result || [])
                setPolicies(policyResponse?.result || [])

            } catch (err) {
                const message = err.response?.data?.message

                setToast({
                    success: false,
                    message: Array.isArray(message)
                        ? message.join(', ')
                        : message || 'Failed to fetch permissions and policies.',
                })
            } finally {
                setLoadingData(false)
            }
        }

        loadData()
    }, [])

    const permissionOptions = permissions.map(permission => ({
        value: permission._id,
        label: permission.name,
    }))

    const policyOptions = policies.map(policy => ({
        value: policy._id,
        label: policy.name,
    }))

    const selectedPermission = permissions.find(
        permission => permission._id === values.permissionID
    )

    const selectedPolicy = policies.find(
        policy => policy._id === values.policyID
    )

    const handleReset = () => {
        setValues({
            permissionID: '',
            policyID: '',
        })
        setToast(null)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (loading) return

        setToast(null)

        if (!values.permissionID) {
            setToast({
                success: false,
                message: 'Please select a permission.',
            })
            return
        }

        if (!values.policyID) {
            setToast({
                success: false,
                message: 'Please select a policy.',
            })
            return
        }

        try {
            setLoading(true)

            const response = await assignPolicytoPermission(
                values.permissionID,
                values.policyID
            )

            setToast({
                success: true,
                message: response?.message || 'Policy assigned successfully.',
            })

            setValues({
                permissionID: '',
                policyID: '',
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
                    : message || 'Failed to assign policy.',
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
                    Assign Policy to Permission
                </h1>

                <p className="mt-1 text-sm text-[#8493A3]">
                    Assign an existing policy to a permission.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-6">

                <div className={sectionClass}>
                    <h2 className={headingClass}>
                        Policy Assignment
                    </h2>

                    <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">

                        <Dropdown
                            label="Permission"
                            name="permissionID"
                            value={values.permissionID}
                            onChange={handleChange}
                            options={permissionOptions}
                            required
                        />

                        <Dropdown
                            label="Policy"
                            name="policyID"
                            value={values.policyID}
                            onChange={handleChange}
                            options={policyOptions}
                            required
                        />

                    </div>

                    {loadingData && (
                        <p className="text-sm text-[#8493A3]">
                            Loading permissions and policies...
                        </p>
                    )}
                </div>

                <div className={sectionClass}>
                    <h2 className={headingClass}>
                        Assignment Summary
                    </h2>

                    <div className="space-y-4">

                        <div className="flex flex-col gap-1 border-b border-[#DCE3EA] pb-4">
                            <span className="text-xs font-semibold text-[#8493A3]">
                                Selected Permission
                            </span>

                            <span className="text-sm font-medium text-[#263445]">
                                {selectedPermission?.name || 'Not selected'}
                            </span>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-[#8493A3]">
                                Selected Policy
                            </span>

                            <span className="text-sm font-medium text-[#263445]">
                                {selectedPolicy?.name || 'Not selected'}
                            </span>
                        </div>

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
                        label={loading ? 'Assigning Policy...' : 'Assign Policy'}
                        disabled={
                            loading ||
                            loadingData ||
                            !values.permissionID ||
                            !values.policyID
                        }
                        loading={loading}
                    />

                </div>

            </form>
        </div>
    )
}

export default AssignPolicytoPermission