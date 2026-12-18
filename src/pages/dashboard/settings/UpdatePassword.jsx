import React, { useState } from 'react'
import DefaultInput from '../../../component/Form/DefaultInput'
import DefaultButton from '../../../component/Buttons/DefaultButton'
import Toast from '../../../component/Toast/Toast'
import { updatePassword } from '../../../services/settings'

const UpdatePassword = () => {
    const [values, setValues] = useState({
        currnt_password: '',
        new_password: '',
        confirmPassword: '',
    })

    const [updating, setUpdating] = useState(false)
    const [toast, setToast] = useState(null)

    const handleChange = (e) => {
        const { name, value } = e.target

        setValues((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!values.currnt_password || !values.new_password || !values.confirmPassword) {
            setToast({
                success: false,
                message: 'Please fill in all password fields',
            })
            return
        }

        if (values.new_password !== values.confirmPassword) {
            setToast({
                success: false,
                message: 'New password and confirmation password do not match',
            })
            return
        }

        if (values.new_password.length < 8) {
            setToast({
                success: false,
                message: 'Password must contain at least 8 characters',
            })
            return
        }

        setUpdating(true)

        try {
            const formData = {
                currnt_password: values.currnt_password,
                new_password: values.new_password,
            }

            const res = await updatePassword(formData)

            setToast({
                success: true,
                message: res.message || 'Password Updated Successfully',
            })

            setTimeout(() => {
                window.location.reload()
            }, 3000)

        } catch (error) {
            setToast({
                success: false,
                message: error.response?.data?.message || 'Password Update Failed',
            })
        } finally {
            setUpdating(false)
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
                <h2 className="text-xl font-semibold text-[#142B3B]">
                    Update Password
                </h2>

                <p className="mt-1 text-sm text-[#8493A3]">
                    Change your account password to keep your account secure.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="rounded-xl border border-[#DCE3EA] bg-white p-6">
                    <div className="space-y-5">
                        <DefaultInput
                            label="Current Password"
                            name="currnt_password"
                            type="password"
                            value={values.currnt_password}
                            placeholder="Enter current password"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="New Password"
                            name="new_password"
                            type="password"
                            value={values.new_password}
                            placeholder="Enter new password"
                            onChange={handleChange}
                        />

                        <DefaultInput
                            label="Confirm New Password"
                            name="confirmPassword"
                            type="password"
                            value={values.confirmPassword}
                            placeholder="Confirm new password"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mt-6 rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] p-4">
                        <p className="text-sm font-semibold text-[#142B3B]">
                            Password Requirements
                        </p>

                        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[#526273]">
                            <li>Minimum 8 characters</li>
                            <li>Include uppercase and lowercase letters</li>
                            <li>Include numbers and special characters</li>
                        </ul>
                    </div>
                </div>

                <div className="flex justify-end">
                    <DefaultButton
                        type="submit"
                        label={updating ? 'Updating...' : 'Update Password'}
                        disabled={updating}
                    />
                </div>
            </form>
        </div>
    )
}

export default UpdatePassword