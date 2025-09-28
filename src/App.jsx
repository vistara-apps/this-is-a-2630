import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Monitoring from './pages/Monitoring'
import Benchmarks from './pages/Benchmarks'
import Optimization from './pages/Optimization'
import Community from './pages/Community'
import Profile from './pages/Profile'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/benchmarks" element={<Benchmarks />} />
          <Route path="/optimization" element={<Optimization />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App