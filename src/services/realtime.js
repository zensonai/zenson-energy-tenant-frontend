
import { useEffect } from 'react'
import { io } from 'socket.io-client'

const useEnergyRealtime = (setEnergyData, setEnergyCost) => {
    useEffect(() => {
        const socket = io(`${import.meta.env.VITE_APP_SERVER}/energy`, {
            transports: ['websocket'],
            reconnection: true,
            reconnectionAttempts: Infinity,
            reconnectionDelay: 1000,
            reconnectionDelayMax: 5000,
            timeout: 10000,
        })

        socket.on('connect', () => {
            console.log('Energy connected:', socket.id)
        })

        socket.on('connect_error', (error) => {
            console.error('Energy connection error:', error.message)
        })

        socket.on('disconnect', (reason) => {
            console.warn('Energy disconnected:', reason)
        })

        socket.on('energy:update', (data) => {
            console.log('ENERGY DATA:', data)
            setEnergyData(data)
        })

        socket.on('energy:cost:update', (data) => {
            console.log('ENERGY COST:', data)
            setEnergyCost(data)
        })

        return () => {
            socket.off('connect')
            socket.off('connect_error')
            socket.off('disconnect')
            socket.off('energy:update')
            socket.off('energy:cost:update')
            socket.disconnect()
        }
    }, [setEnergyData, setEnergyCost])
}

export default useEnergyRealtime
