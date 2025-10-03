import React from 'react'
import { Routes, Route } from 'react-router-dom'
import DashboardOverview from './dashboard/DashboardOverview'
import LeadsPage from './dashboard/LeadsPage'
import SettingsPage from './dashboard/SettingsPage'

export default function Dashboard() {
  return (
    <Routes>
      <Route path="/" element={<DashboardOverview />} />
      <Route path="/leads" element={<LeadsPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  )
}