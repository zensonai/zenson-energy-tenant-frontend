import API from "./api"

const token = localStorage.getItem('access_token')

export async function fetchRoles() {
    const res = await API.get('admin/roles', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function fetchPermissions() {
    const res = await API.get('admin/permissions', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function fetchPolicies() {
    const res = await API.get('admin/policies', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function createPolicy(formData) {
    const res = await API.post('admin/policies', formData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function createPermission(formData) {
    const res = await API.post('admin/permissions', formData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function assignPolicytoPermission(permissionID, policyID) {
    const res = await API.post(`admin/permissions/${permissionID}/policies/${policyID}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}


export async function removePolicyFromPermission(permissionID, policyID) {
    const res = await API.delete(`admin/permissions/${permissionID}/policies/${policyID}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}


export async function assignPermissiontoRole(roleID, permissionID) {
    const res = await API.post(`admin/roles/${roleID}/permissions/${permissionID}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function removePermissionFromRole(roleID, permissionID) {
    const res = await API.delete(`admin/roles/${roleID}/permissions/${permissionID}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}


export async function updatePolicy(policyID, formData) {
    const res = await API.patch(`admin/policy/${policyID}`, formData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

// user manamgnet

export async function fetchUsers() {
    const res = await API.get('admin/users', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}


export async function fetchUserID(id) {
    const res = await API.get(`admin/user/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}


export async function updateUserRole(id, formData) {
    const res = await API.patch(`admin/user-role-update/${id}`, formData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function updateUserState(id, formData) {
    const res = await API.patch(`admin/update-user-stats/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function getAuditlogs() {
    const res = await API.get(`admin/fetch-auditlogs`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}

export async function fetchAuditlogbyID(id) {
    const res = await API.get(`admin/auditlog-by-id/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
}
