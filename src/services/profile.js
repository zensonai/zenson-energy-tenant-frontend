import API from "./api"

const token = localStorage.getItem('access_token')

export async function fetchProfile() {
    const res = await API.get('/profile/my-profile', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function updateProfile(formData) {
    const res = await API.patch('/profile/update-my-profile', formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
        }
    })

    return res.data
}