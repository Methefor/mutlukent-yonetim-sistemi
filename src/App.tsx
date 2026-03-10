import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { AppLayout } from './components/layout/AppLayout'
import Login from './features/auth/Login'
import Dashboard from './features/dashboard/Dashboard'
import ReportList from './features/reports/ReportList'
import ReportNew from './features/reports/ReportNew'
import Settings from './features/settings/Settings'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reports" element={<ReportList />} />
          <Route path="/reports/new" element={<ReportNew />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
