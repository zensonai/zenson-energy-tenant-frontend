import API from "./api"

const token = localStorage.getItem('access_token')

export async function createLocation(formData) {
    const res = await API.post('/energy-location/create-location', formData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function fetchLocations() {
    const res = await API.get('/energy-location/fetch-locations', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function fetchLocationID(id) {
    const res = await API.get(`/energy-location/fetch-location/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function updateLocation(id, formData) {
    const res = await API.patch(`/energy-location/location-update/${id}`, formData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function assignStaff(id, email) {
    const res = await API.patch(`/energy-location/assign-staff/${id}`, { email }, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}


// export async function removeStaff(id, email) {
//     const res = await API.delete(`/energy-location/remove-staff/${id}`, {email}, {
//         headers: {
//             Authorization: `Bearer ${token}`,
//         },
//     })

//     return res.data
// }

export async function removeStaff(id, email) {
    const res = await API.delete(`/energy-location/remove-staff/${id}`, {
        data: { email },
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function fetchLocatioData() {
    const res = await API.get('/energy-location/fetch-location-data', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}
// maintenance

// reqest maintenance

export async function createLocationmaintenance(formData) {
    const res = await API.post('/energy-location/create-maintenance', formData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function fetchLocationMaintenance() {
    const res = await API.get(`/energy-location/fetch-location-maintenance`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function approveMaintenanceReqeust(id) {
    const res = await API.patch(`/energy-location/location-admin-approved/${id}`, {}, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function maintenanceTask(formData) {
    const res = await API.post(`/energy-location/location-maintenance-task`, formData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function maintenanceLogs() {
    const res = await API.get(`/energy-location/fetch-maintenance-logs`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function createEnergyCost(formData) {
    const res = await API.post(`/energy-location/create-energy-cost`, formData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}

export async function fetchEnergyCosts() {
    const res = await API.get(`/energy-location/fetch-energy-conts`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}



export async function updateCostStatus(id) {
    const res = await API.patch(`/energy-location/update-cost-status/${id}`, {}, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    return res.data
}



export async function energyandCost() {
    const res = await API.get(`/energy-location/fetch-energy-cost`, {
        headers: {},
    })

    return res.data
}