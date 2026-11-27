import './App.css'

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import LostItems from './pages/LostItems'
import FoundItems from './pages/FoundItems'
import ReportItem from './pages/ReportItem'
import MyReports from './pages/MyReports'
import Notifications from './pages/Notifications'

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        <Navbar />

        <div className="layout">
          <Sidebar />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/lost-items" element={<LostItems />} />
              <Route path="/found-items" element={<FoundItems />} />
              <Route path="/report-item" element={<ReportItem />} />
              <Route path="/my-reports" element={<MyReports />} />
              <Route path="/notifications" element={<Notifications />} />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

        </div>
      </div>
    </BrowserRouter>
  )
}

export default App