import Dashboard from '@/Component/Pages/DashBoard/Dashboard'
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AddStaff from '@/Component/Pages/AddStaff'
import AddClientPage from '@/Component/Pages/ManageClient/AddClient'
import ScheduleClient from '@/Component/Pages/ManageClient/ScheduleClient'
import Login from '@/Component/Pages/Auth/Login'
import StaffLogin from '@/Component/Pages/Auth/StaffLogin'
import MainPipeline from '@/Component/Pages/Pipeline/MainPipeline'

export const routes = {
  login: '/login',
  staffLogin:"/staff-login",
  dashboard: '/dashboard',
  staff: {
    add: '/staff/add',
  },
  clients: {
    add: '/clients/add',
    list: '/clients/list',
  },
  schedule: {
    root: '/schedule',
    new: '/schedule/new',
    daily: '/schedule/daily',
    weekly: '/schedule/weekly'
  },
  email: '/email',
  pipeline: '/pipeline'
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={routes.login} replace />} />
      {/* <Route path="/staff-login" element={<Navigate to={routes.staffLogin} replace />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path="/staff-login" element={<StaffLogin />} />
      <Route path={routes.dashboard} element={<Dashboard />} />
      <Route path={routes.staff.add} element={<AddStaff />} />
      <Route path={routes.clients.add} element={<AddClientPage />} />
      <Route path={routes.clients.list} element={<ScheduleClient />} />
      <Route path={routes.pipeline} element={<MainPipeline />} />
    </Routes>
  )
}

export default AppRoutes
