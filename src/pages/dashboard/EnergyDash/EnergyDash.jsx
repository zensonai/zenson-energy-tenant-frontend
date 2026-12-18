// RadarChart
// import React, { useEffect, useState } from 'react'
// import useEnergyRealtime from '../../../services/realtime'
// import { fetchLocatioData } from '../../../services/location'
// import { MdEnergySavingsLeaf } from "react-icons/md";

// const EnergyDashbord = () => {
//     const [energyData, setEnergyData] = useState(null)
//     const [energyCost, setEnergyCost] = useState(null)
//     useEnergyRealtime(setEnergyData, setEnergyCost)

//     const [locations, setLocations] = useState([])

//     const fetchLocations = async () => {
//         try {
//             const res = await fetchLocatioData()
//             setLocations(res.result)
//         }
//         catch (err) {
//             console.log(err)
//         }
//     }

//     useEffect(() => {
//         fetchLocations()
//     }, [])

//     const cardData = [
//         {
//             id: 1,
//             name: "",
//             desc: "",
//             icon: MdEnergySavingsLeaf,
//             countdata: 250
//         },
//         {
//             id: 2,
//             name: "Locations",
//             desc: "",
//             icon: MdEnergySavingsLeaf,
//             countdata: locations.length
//         },
//         {
//             id: 3,
//             name: "",
//             desc: "",
//             icon: MdEnergySavingsLeaf,
//             countdata: 250
//         }
//     ]

//     return (
//         <div>
//             <div>
//                 <h3>Real-time Energy Data</h3>

//                 {energyData?.meters?.map((meter, index) => {
//                     return (
//                         <div key={index}>
//                             <h4>{meter.location?.name || meter.location_id}</h4>
//                             <p>Location ID: {meter.location_id}</p>
//                             <p>Voltage: {meter.voltage_volt ?? 0} V</p>
//                             <p>Current: {meter.current_amp ?? 0} A</p>
//                             <p>Active Power: {meter.active_power_kw ?? 0} kW</p>
//                             <p>Apparent Power: {meter.apparent_power_kva ?? 0} kVA</p>
//                             <p>Power Factor: {meter.power_factor ?? 0}</p>
//                             <p>Energy: {meter.total_energy_kwh ?? 0} kWh</p>
//                             <p>Maximum Demand: {meter.maximum_demand_kva ?? 0} kVA</p>
//                         </div>
//                     )
//                 })}
//             </div>

//             <div>
//                 <h3>Real-time Energy Cost</h3>

//                 {energyCost?.meter_costs?.map((meter, index) => {
//                     return (
//                         <div key={index}>
//                             <h4>
//                                 {locations.find((location) => location._id === meter.locationID)?.location_name || meter.locationID}
//                             </h4>
//                             <p>Energy: {meter.total_kwh ?? 0} kWh</p>
//                             <p>Energy Cost: LKR {Number(meter.total_cost ?? 0).toFixed(2)}</p>
//                         </div>
//                     )
//                 })}

//                 {energyCost && (
//                     <div>
//                         <h4>{energyCost.period_type} Total</h4>
//                         <p>Total Energy: {energyCost.total_kwh ?? 0} kWh</p>
//                         <p>Total Cost: LKR {Number(energyCost.total_cost ?? 0).toFixed(2)}</p>
//                     </div>
//                 )}
//             </div>

//             <div className="">
//                 {locations.length}
//             </div>

//             {
//                 locations.map((data, index) => {
//                     return (
//                         <div className="" key={index}>
//                             {data.location_id}
//                         </div>
//                     )
//                 })
//             }
//         </div>
//     )
// }

// export default EnergyDashbord
