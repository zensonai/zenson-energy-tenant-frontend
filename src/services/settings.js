import API from "./api"

const token = localStorage.getItem('access_token')

export async function updatePassword(formData) {
    const res = await API.post('/profile/update-password', formData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function fetchmyAuditlogs() {
    const res = await API.get('/profile/my-auditlogs', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}