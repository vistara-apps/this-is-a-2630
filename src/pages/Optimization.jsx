import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'
import { 
  Download, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  ExternalLink,
  Zap,
  Shield,
  TrendingUp
} from 'lucide-react'

const Optimization = () => {
  const { user, hardwareProfile } = useApp()
  const [activeTab, setActiveTab] = useState('drivers')

  const driverRecommendations = [
    {
      id: 1,
      component: 'NVIDIA Graphics Driver',
      current: '535.98',
      recommended: '545.29.02',
      priority: 'high',
      benefits: ['Performance improvement', 'Security fixes', 'New game optimizations'],
      stability: 95,
      performance: 8,
      releaseDate: '2024-01-10',
      downloadUrl: 'https://nvidia.com/drivers'
    },
    {
      id: 2,
      component: 'AMD Chipset Driver',
      current: '4.10.0.288',
      recommended: '4.11.0.320',
      priority: 'medium',
      benefits: ['Power management improvements', 'USB stability'],
      stability: 98,
      performance: 3,
      releaseDate: '2024-01-08',
      downloadUrl: 'https://amd.com/support'
    },
    {
      id: 3,
      component: 'Linux Kernel',
      current: '6.2.0-26',
      recommended: '6.2.0-39',
      priority: 'high',
      benefits: ['Security patches', 'Hardware support', 'Performance optimizations'],
      stability: 92,
      performance: 12,
      releaseDate: '2024-01-12',
      downloadUrl: '#'
    }
  ]

  const systemOptimizations = [
    {
      id: 1,
      title: 'Enable CPU Governor Performance Mode',
      description: 'Switch from powersave to performance governor for better CPU performance',
      impact: 'High',
      difficulty: 'Easy',
      command: 'sudo cpupower frequency-set -g performance',
      enabled: false
    },
    {
      id: 2,
      title: 'Optimize I/O Scheduler',
      description: 'Change I/O scheduler to mq-deadline for better SSD performance',
      impact: 'Medium',
      difficulty: 'Medium',
      command: 'echo mq-deadline | sudo tee /sys/block/nvme0n1/queue/scheduler',
      enabled: true
    },
    {
      id: 3,
      title: 'Configure Swappiness',
      description: 'Reduce swappiness to 10 for better performance with high RAM',
      impact: 'Medium',
      difficulty: 'Easy',
      command: 'echo "vm.swappiness=10" | sudo tee -a /etc/sysctl.conf',
      enabled: false
    },
    {
      id: 4,
      title: 'Enable Transparent Huge Pages',
      description: 'Optimize memory management for applications',
      impact: 'Low',
      difficulty: 'Easy',
      command: 'echo always | sudo tee /sys/kernel/mm/transparent_hugepage/enabled',
      enabled: true
    }
  ]

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-500/20'
      case 'medium': return 'text-yellow-400 bg-yellow-500/20'
      case 'low': return 'text-green-400 bg-green-500/20'
      default: return 'text-gray-400 bg-gray-500/20'
    }
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-red-400'
      case 'Medium': return 'text-yellow-400'
      case 'Low': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  const isPro = user.subscriptionTier === 'Pro' || user.subscriptionTier === 'Elite'

  const tabs = [
    { id: 'drivers', name: 'Driver Updates', icon: Download },
    { id: 'system', name: 'System Optimization', icon: Zap },
    { id: 'security', name: 'Security Patches', icon: Shield }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">System Optimization</h1>
        <p className="mt-2 text-gray-400">
          Driver recommendations and system optimizations for {hardwareProfile.cpuInfo.model}
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-dark-700">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Driver Updates Tab */}
      {activeTab === 'drivers' && (
        <div className="space-y-6">
          {!isPro && (
            <Card className="border-yellow-600 bg-gradient-to-r from-yellow-900/20 to-yellow-800/20">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-yellow-400" />
                <div>
                  <h3 className="text-white font-medium">Pro Feature Required</h3>
                  <p className="text-yellow-400 text-sm">
                    Driver recommendations require a Pro or Elite subscription.
                  </p>
                </div>
                <Button variant="outline" className="ml-auto">
                  Upgrade Now
                </Button>
              </div>
            </Card>
          )}

          <div className="space-y-4">
            {driverRecommendations.map((driver) => (
              <Card key={driver.id} className={!isPro ? 'opacity-50 pointer-events-none' : ''}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">{driver.component}</h3>
                      <span className={`px-2 py-1 text-xs rounded ${getPriorityColor(driver.priority)}`}>
                        {driver.priority} priority
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <span className="text-gray-400 text-sm">Current Version</span>
                        <p className="text-white font-medium">{driver.current}</p>
                      </div>
                      <div>
                        <span className="text-gray-400 text-sm">Recommended</span>
                        <p className="text-white font-medium">{driver.recommended}</p>
                      </div>
                      <div>
                        <span className="text-gray-400 text-sm">Stability Score</span>
                        <p className="text-white font-medium">{driver.stability}%</p>
                      </div>
                      <div>
                        <span className="text-gray-400 text-sm">Performance Gain</span>
                        <p className="text-green-400 font-medium">+{driver.performance}%</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <span className="text-gray-400 text-sm">Benefits:</span>
                      <ul className="mt-1 space-y-1">
                        {driver.benefits.map((benefit, index) => (
                          <li key={index} className="text-white text-sm flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-400" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Clock className="h-4 w-4" />
                      Released: {driver.releaseDate}
                    </div>
                  </div>

                  <div className="ml-6 flex flex-col gap-2">
                    <Button variant="primary" className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Update
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <ExternalLink className="h-4 w-4" />
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* System Optimization Tab */}
      {activeTab === 'system' && (
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-white mb-4">System Performance Tweaks</h3>
            <p className="text-gray-400 mb-6">
              These optimizations can improve your system performance. Apply with caution and create backups.
            </p>
            
            <div className="space-y-4">
              {systemOptimizations.map((optimization) => (
                <div key={optimization.id} className="border border-dark-600 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-white font-medium">{optimization.title}</h4>
                        <span className={`text-xs ${getImpactColor(optimization.impact)}`}>
                          {optimization.impact} Impact
                        </span>
                        <span className="text-xs text-gray-400">
                          {optimization.difficulty}
                        </span>
                      </div>
                      
                      <p className="text-gray-400 text-sm mb-3">{optimization.description}</p>
                      
                      <div className="bg-dark-800 rounded p-2 font-mono text-sm text-gray-300">
                        {optimization.command}
                      </div>
                    </div>

                    <div className="ml-4 flex items-center gap-2">
                      {optimization.enabled ? (
                        <div className="flex items-center gap-2 text-green-400">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-sm">Applied</span>
                        </div>
                      ) : (
                        <Button 
                          variant="outline" 
                          size="sm"
                          disabled={!isPro}
                        >
                          Apply
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {!isPro && (
            <Card className="border-primary-600 bg-gradient-to-r from-primary-900/20 to-primary-800/20">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-white mb-2">Unlock System Optimizations</h3>
                <p className="text-gray-400 mb-4">
                  Get automated system optimization scripts and performance tweaks with Pro.
                </p>
                <Button variant="primary">
                  Upgrade to Pro - $5/month
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Security Patches Tab */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-6 w-6 text-green-400" />
              <h3 className="text-lg font-semibold text-white">Security Status: Up to Date</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">0</div>
                <div className="text-sm text-gray-400">Critical Vulnerabilities</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">2</div>
                <div className="text-sm text-gray-400">Moderate Issues</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-400">12</div>
                <div className="text-sm text-gray-400">Low Priority</div>
              </div>
            </div>

            <div className="bg-dark-800 rounded-lg p-4">
              <h4 className="text-white font-medium mb-2">Latest Security Updates</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Kernel security patch 6.2.0-39</span>
                  <span className="text-green-400">Applied</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">OpenSSL update 3.0.2-0ubuntu1.12</span>
                  <span className="text-green-400">Applied</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Mesa drivers security update</span>
                  <span className="text-yellow-400">Pending</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* System Health Score */}
      <Card variant="elevated">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">System Health Score</h3>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-400" />
            <span className="text-2xl font-bold text-green-400">87</span>
            <span className="text-gray-400">/100</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-green-400">95%</div>
            <div className="text-sm text-gray-400">Driver Health</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-yellow-400">78%</div>
            <div className="text-sm text-gray-400">Performance</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-green-400">92%</div>
            <div className="text-sm text-gray-400">Security</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-green-400">85%</div>
            <div className="text-sm text-gray-400">Stability</div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Optimization