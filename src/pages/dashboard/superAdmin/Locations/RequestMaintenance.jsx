import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createLocationmaintenance } from '../../../../services/location'
import useForm from '../../../../hooks/useForm'
import TextAreaInput from '../../../../component/Form/TextAreaInput'
import DefaultButton from '../../../../component/Buttons/DefaultButton'
import Toast from '../../../../component/Toast/Toast'

const RequestMaintenance = () => {
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const navigate = useNavigate()

    const { values, handleChange } = useForm({
        requestNote: '',
    })

    const createLocationMaintenance = async (e) => {
        e.preventDefault()
        setLoading(true)


        try {
            const formData = {
                requestNote: values.requestNote
            }

            const res = await createLocationmaintenance(formData)

            if (res.success === true) {
                setToast({
                    success: true,
                    message: res.message,
                })

                setTimeout(() => {
                    navigate('/dashboard/location/maintenance', { replace: true })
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
        <div>
            {toast && (
                <div className="fixed right-5 top-5 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}
            <div className="bg-white p-8 rounded-lg shadow">
                <form onSubmit={createLocationMaintenance} method="post">
                    <div className="">
                        <TextAreaInput
                            label={"Location Maintenance Request Note"}
                            value={values.requestNote}
                            name={'requestNote'}
                            placeholder='Location Maintenance Request Note'
                            required
                            onChange={handleChange}
                        />
                    </div>

                    <div className="">
                        <DefaultButton
                            type='submit'
                            label={loading ? 'Requesting...' : 'Request Location Maintenance'}
                        />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default RequestMaintenance