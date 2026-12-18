import API from "./api";

export async function registation(formData) {
    const res = await API.post('auth/register', formData)
    return res.data
}

export async function verfyEmail(token) {
    const res = await API.post(`auth/verfiy-email/${encodeURIComponent(token)}`)
    return res.data
}

export async function signIn(formData) {
    const res = await API.post('auth/login', formData)
    return res.data
}

export async function forgetPassword(formData) {
    const res = await API.post('auth/forget-password', formData)
    return res.data
}

export async function resetPassword(token, formData) {
    const res = await API.post(`auth/reset-password/${token}`, formData)
    return res.data
}
