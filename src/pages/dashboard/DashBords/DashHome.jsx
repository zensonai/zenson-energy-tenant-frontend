
import React, { useState } from 'react'
import { useAuth } from '../../../context/AuthContext'
import useEnergyRealtime from '../../../services/realtime'
import EnergyDashbord from '../EnergyDash/EnergyDashbord'
import SuperAdminDash from './SuperAdminDash'

const DashHome = () => {
    const { auth } = useAuth()
    const [energyData, setEnergyData] = useState(null)

    useEnergyRealtime(setEnergyData)

    return (
        <div>
            {
                auth?.user?.role !== "SUPER_ADMIN" ? 
                <div className="">
                    <EnergyDashbord />
                </div>
                :
                <div className="">
                    <SuperAdminDash />
                </div>
            }
        </div>
    )
}

export default DashHome
