import { BrowserRouter, Route, Routes } from 'react-router-dom'
import WebSite from '../layouts/WebSite'
import DefultError from '../component/Errors/DefultError'
import HomePage from '../pages/website/Home/HomePage'
import Login from '../pages/auth/Login'
import Registation from '../pages/auth/Registation'
import ForgetPassword from '../pages/auth/ForgetPassword'
import About from '../pages/website/About/About'
import Features from '../pages/website/Features/Features'
import Unauthorized from './Unauthorized'
import VerifyEmail from '../pages/auth/VerifyEmail'
import ResetPassword from '../pages/auth/ResetPassword'
import DashError from '../component/Dashboard/DashError'
import PrivateRoute from './PrivateRoute'
import Dashboard from '../layouts/Dashboard'
import Abacs from '../pages/dashboard/superAdmin/Access/Abacs'
import ViewProfile from '../pages/dashboard/Profile/ViewProfile'
import SettingsPage from '../pages/dashboard/settings/SettingsPage'
import Notifications from '../pages/dashboard/notifications/Notifications'
import Users from '../pages/dashboard/superAdmin/Users/Users'
import ViewUser from '../pages/dashboard/superAdmin/Users/ViewUser'
import LoginHistory from '../pages/dashboard/superAdmin/Auditlogs/LoginHistory'
import AuditLogs from '../pages/dashboard/superAdmin/Auditlogs/AuditLogs'
import DashHome from '../pages/dashboard/DashBords/DashHome'
import Locations from '../pages/dashboard/superAdmin/Locations/Locations'
import CreateLocation from '../pages/dashboard/superAdmin/Locations/CreateLocation'
import AssignStaff from '../pages/dashboard/superAdmin/Locations/AssignStaff'
import UpdateLocation from '../pages/dashboard/superAdmin/Locations/UpdateLocation'
import LocationStaff from '../pages/dashboard/locationStaff/LocationStaff'
import EnergyDashbord from '../pages/dashboard/EnergyDash/EnergyDashbord'
import RequestMaintenance from '../pages/dashboard/superAdmin/Locations/RequestMaintenance'
import LocationMaintenanceRequests from '../pages/dashboard/superAdmin/Locations/LocationMaintenanceRequests'
import MaintenanceTask from '../pages/dashboard/superAdmin/Locations/MaintenanceTask'
import MaintenanceLogs from '../pages/dashboard/superAdmin/Locations/MaintenanceLogs'
import EnergyCostCreate from '../pages/dashboard/superAdmin/Locations/Costs/EnergyCostCreate'
import EnergyCosts from '../pages/dashboard/superAdmin/Locations/Costs/EnergyCosts'
import ContactUs from '../pages/website/ContactUs/ContactUs'
import Monitoring from '../pages/website/Monitoring/Monitoring'


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<WebSite />} >
                    <Route path='*' element={<DefultError />} />

                    <Route index element={<HomePage />} />
                    <Route path='about' element={<About />} />
                    <Route path='features' element={<Features />} />
                    <Route path='contact-us' element={<ContactUs /> } />

                    <Route path='monitoring' element={<Monitoring /> } />


                    <Route path='/registation' element={<Registation />} />
                    <Route path='/verify-email' element={<VerifyEmail />} />

                    <Route path='/sign-in' element={<Login />} />
                    <Route path='/forgot-password' element={<ForgetPassword />} />
                    <Route path='/reset-password' element={<ResetPassword />} />

                    <Route path='unauthorized' element={<Unauthorized />} />
                </Route>


                <Route path='/dashboard/' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><Dashboard /></PrivateRoute>}>
                    <Route path='*' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><DashError /></PrivateRoute>} />

                    <Route index element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><DashHome /></PrivateRoute>} />
                    <Route path='energy-dashboard' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><EnergyDashbord /></PrivateRoute>} />



                    <Route path='my-profile' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><ViewProfile /></PrivateRoute>} />
                    <Route path='settings' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><SettingsPage /></PrivateRoute>} />
                    <Route path='notifications' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><Notifications /></PrivateRoute>} />

                    <Route path='access/abac' element={<PrivateRoute roles={['SUPER_ADMIN']} ><Abacs /></PrivateRoute>} />

                    <Route path='platfrom-users' element={<PrivateRoute roles={['SUPER_ADMIN']} ><Users /></PrivateRoute>} />
                    <Route path='view-user/:id' element={<PrivateRoute roles={['SUPER_ADMIN']} ><ViewUser /></PrivateRoute>} />

                    <Route path='security/login-history' element={<PrivateRoute roles={['SUPER_ADMIN']} ><LoginHistory /></PrivateRoute>} />
                    <Route path='security/audit-logs' element={<PrivateRoute roles={['SUPER_ADMIN']} ><AuditLogs /></PrivateRoute>} />
        

                    <Route path='locations' element={<PrivateRoute roles={['SUPER_ADMIN']} ><Locations /></PrivateRoute>} />
                    <Route path='location/create' element={<PrivateRoute roles={['SUPER_ADMIN']} ><CreateLocation /></PrivateRoute>} />
                    <Route path='location/assign-staff' element={<PrivateRoute roles={['SUPER_ADMIN']} ><AssignStaff /></PrivateRoute>} />
                    <Route path='location/update-location/:id' element={<PrivateRoute roles={['SUPER_ADMIN']} ><UpdateLocation /></PrivateRoute>} />


                    {/* locationStaff */}
                    <Route path='cost/create-energy-cost' element={<PrivateRoute roles={['SUPER_ADMIN']} ><EnergyCostCreate /></PrivateRoute>} />
                    <Route path='costs/energy-cost' element={<PrivateRoute roles={['SUPER_ADMIN']} ><EnergyCosts /></PrivateRoute>} />

                    <Route path='location/staff' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN']} ><LocationStaff /></PrivateRoute>} />

                    <Route path='location/maintenance-request' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><RequestMaintenance /></PrivateRoute>} />
                    <Route path='location/maintenance' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><LocationMaintenanceRequests /></PrivateRoute>} />
                    <Route path='location/maintenance-tasks' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><MaintenanceTask /></PrivateRoute>} />
                    <Route path='location/maintenance-logs' element={<PrivateRoute roles={['SUPER_ADMIN', 'LOCATION_ADMIN', 'LOCATION_STAFF']} ><MaintenanceLogs /></PrivateRoute>} />
                    



                </Route>

            </Routes>
        </BrowserRouter>
    )
}

export default App
