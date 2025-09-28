import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 'user-1',
    email: 'admin@phoronix-nano.dev',
    subscriptionTier: 'Elite', // Free, Pro, Elite
    createdAt: new Date().toISOString()
  })

  const [hardwareProfile, setHardwareProfile] = useState({
    profileId: 'hw-1',
    userId: 'user-1',
    cpuInfo: {
      model: 'AMD Ryzen 9 7950X',
      cores: 16,
      threads: 32,
      baseSpeed: 4.5,
      maxSpeed: 5.7
    },
    gpuInfo: {
      model: 'NVIDIA RTX 4080',
      memory: '16GB GDDR6X',
      driver: '535.98'
    },
    ramInfo: {
      total: '32GB',
      type: 'DDR5-5600',
      usage: 0
    },
    diskInfo: {
      primary: 'Samsung 980 PRO 2TB NVMe',
      usage: 0
    },
    osInfo: {
      distro: 'Ubuntu 23.04',
      kernel: '6.2.0-26-generic'
    }
  })

  const [metrics, setMetrics] = useState({
    cpu: {
      temperature: 45,
      usage: 15,
      load: [12, 18, 25, 15, 8, 12, 20]
    },
    gpu: {
      temperature: 38,
      usage: 5,
      memory: 2.1
    },
    ram: {
      usage: 45,
      total: 32,
      available: 17.6
    },
    disk: {
      usage: 68,
      read: 125,
      write: 89
    },
    network: {
      download: 15.2,
      upload: 2.8
    }
  })

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'info',
      message: 'New NVIDIA driver 545.29.02 available',
      timestamp: new Date().toISOString()
    }
  ])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpu: {
          ...prev.cpu,
          temperature: 40 + Math.random() * 20,
          usage: 10 + Math.random() * 30,
          load: prev.cpu.load.slice(1).concat([Math.floor(Math.random() * 40)])
        },
        gpu: {
          ...prev.gpu,
          temperature: 35 + Math.random() * 15,
          usage: Math.random() * 20,
          memory: 1 + Math.random() * 4
        },
        ram: {
          ...prev.ram,
          usage: 40 + Math.random() * 20,
          available: 12 + Math.random() * 8
        },
        disk: {
          ...prev.disk,
          read: 50 + Math.random() * 200,
          write: 30 + Math.random() * 150
        },
        network: {
          download: Math.random() * 50,
          upload: Math.random() * 10
        }
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const value = {
    user,
    setUser,
    hardwareProfile,
    setHardwareProfile,
    metrics,
    setMetrics,
    alerts,
    setAlerts
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}