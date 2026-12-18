import API from "./api"

const token = localStorage.getItem('access_token')

export async function fetchmyNotifications() {
    const res = await API.get('/notifications/fetch-notifications', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function readNotification(notificationID) {
    const res = await API.patch(`/notifications/read-notifications/${notificationID}`, {}, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

