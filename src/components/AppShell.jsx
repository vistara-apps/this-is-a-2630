import React, { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { 
  Activity, 
  BarChart3, 
  Cpu, 
  Settings, 
  Users, 
  User,
  Menu,
  X,
  Zap
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const AppShell = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { user, alerts } = useApp()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Activity },
    { name: 'Monitoring', href: '/monitoring', icon: Cpu },
    { name: 'Benchmarks', href: '/benchmarks', icon: BarChart3 },
    { name: 'Optimization', href: '/optimization', icon: Settings },
    { name: 'Community', href: '/community', icon: Users, elite: true },
    { name: 'Profile', href: '/profile', icon: User }
  ]

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Elite': return 'text-yellow-400'
      case 'Pro': return 'text-blue-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-dark-900/80" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-dark-800 border-r border-dark-700">
          <SidebarContent 
            navigation={navigation} 
            location={location} 
            user={user} 
            getTierColor={getTierColor}
            onClose={() => setSidebarOpen(false)}
          />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-dark-800 border-r border-dark-700">
          <SidebarContent 
            navigation={navigation} 
            location={location} 
            user={user} 
            getTierColor={getTierColor}
          />
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-dark-700 bg-dark-800/95 backdrop-blur px-4 sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-400 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-dark-600" />
              <div className="flex items-center gap-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-sm font-semibold text-white">Phoronix Nano</h1>
                  <p className="text-xs text-gray-400">Hardware Insights</p>
                </div>
              </div>
            </div>

            <div className="flex flex-1 justify-end items-center gap-x-4 lg:gap-x-6">
              {/* Alerts indicator */}
              {alerts.length > 0 && (
                <div className="flex items-center gap-x-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-600">
                    <span className="text-xs font-medium text-white">{alerts.length}</span>
                  </div>
                  <span className="text-sm text-gray-400">Alerts</span>
                </div>
              )}

              {/* User info */}
              <div className="flex items-center gap-x-2">
                <div className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="hidden lg:block">
                  <span className={`text-sm font-medium ${getTierColor(user.subscriptionTier)}`}>
                    {user.subscriptionTier}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

const SidebarContent = ({ navigation, location, user, getTierColor, onClose }) => (
  <>
    <div className="flex flex-col flex-grow pt-5 overflow-y-auto">
      <div className="flex items-center flex-shrink-0 px-4">
        <div className="flex items-center gap-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">Phoronix Nano</h1>
            <p className="text-xs text-gray-400">v1.0.0</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="ml-auto lg:hidden">
            <X className="h-6 w-6 text-gray-400" />
          </button>
        )}
      </div>

      <nav className="mt-8 flex-1 space-y-1 px-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          const isDisabled = item.elite && user.subscriptionTier !== 'Elite'
          
          return (
            <Link
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={`
                group flex items-center px-2 py-2 text-sm font-medium rounded-md
                ${isActive 
                  ? 'bg-primary-600 text-white' 
                  : isDisabled
                    ? 'text-gray-500 cursor-not-allowed'
                    : 'text-gray-300 hover:bg-dark-700 hover:text-white'
                }
              `}
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
              {item.name}
              {item.elite && (
                <span className="ml-auto text-xs text-yellow-400">Elite</span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="flex-shrink-0 p-4 border-t border-dark-700">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-primary-600 flex items-center justify-center">
            <User className="h-5 w-5 text-white" />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-white truncate">{user.email}</p>
            <p className={`text-xs ${getTierColor(user.subscriptionTier)}`}>
              {user.subscriptionTier} Plan
            </p>
          </div>
        </div>
      </div>
    </div>
  </>
)

export default AppShell