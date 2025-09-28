import React from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import MetricDisplay from '../components/MetricDisplay'
import AlertNotification from '../components/AlertNotification'
import BenchmarkChart from '../components/BenchmarkChart'
import { Cpu, HardDrive, Activity, Thermometer, Zap, Wifi } from 'lucide-react'

const Dashboard = () => {
  const { metrics, alerts, hardwareProfile, user } = useApp()

  // Mock recent benchmark data
  const recentBenchmarks = [
    { name: 'Geekbench', value: 2840 },
    { name: 'Cinebench', value: 1950 },
    { name: 'Disk I/O', value: 3200 },
    { name: 'Network', value: 950 }
  ]

  const cpuLoadData = metrics.cpu.load.map((value, index) => ({
    name: `${index + 1}m`,
    value
  }))

  const getTemperatureStatus = (temp) => {
    if (temp > 70) return 'danger'
    if (temp > 60) return 'warning'
    return 'normal'
  }

  const getUsageStatus = (usage) => {
    if (usage > 80) return 'danger'
    if (usage > 60) return 'warning'
    return 'normal'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="mt-2 text-gray-400">
          System overview for {hardwareProfile.cpuInfo.model}
        </p>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Active Alerts</h2>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <AlertNotification key={alert.id} alert={alert} variant="info" />
            ))}
          </div>
        </div>
      )}

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricDisplay
          title="CPU Temperature"
          value={Math.round(metrics.cpu.temperature)}
          unit="°C"
          status={getTemperatureStatus(metrics.cpu.temperature)}
          icon={Thermometer}
          variant="withTrendIndicator"
          trend={{ direction: 'stable', value: '0.2°C' }}
        />
        
        <MetricDisplay
          title="CPU Usage"
          value={Math.round(metrics.cpu.usage)}
          unit="%"
          status={getUsageStatus(metrics.cpu.usage)}
          icon={Cpu}
          variant="withTrendIndicator"
          trend={{ direction: 'down', value: '2%' }}
        />
        
        <MetricDisplay
          title="RAM Usage"
          value={Math.round(metrics.ram.usage)}
          unit="%"
          status={getUsageStatus(metrics.ram.usage)}
          icon={Activity}
          variant="withTrendIndicator"
          trend={{ direction: 'up', value: '1%' }}
        />
        
        <MetricDisplay
          title="Disk Usage"
          value={metrics.disk.usage}
          unit="%"
          status={getUsageStatus(metrics.disk.usage)}
          icon={HardDrive}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BenchmarkChart
          data={cpuLoadData}
          variant="line"
          title="CPU Load (Last 7 minutes)"
          height={250}
        />
        
        <BenchmarkChart
          data={recentBenchmarks}
          variant="bar"
          title="Recent Benchmark Scores"
          height={250}
        />
      </div>

      {/* System Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="elevated">
          <h3 className="text-lg font-semibold text-white mb-4">Hardware Profile</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">CPU:</span>
              <span className="text-white">{hardwareProfile.cpuInfo.model}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">GPU:</span>
              <span className="text-white">{hardwareProfile.gpuInfo.model}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">RAM:</span>
              <span className="text-white">{hardwareProfile.ramInfo.total} {hardwareProfile.ramInfo.type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Storage:</span>
              <span className="text-white">{hardwareProfile.diskInfo.primary}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">OS:</span>
              <span className="text-white">{hardwareProfile.osInfo.distro}</span>
            </div>
          </div>
        </Card>

        <Card variant="elevated">
          <h3 className="text-lg font-semibold text-white mb-4">Real-time Metrics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-x-2">
                <Zap className="h-4 w-4 text-yellow-400" />
                <span className="text-gray-400">GPU Temperature</span>
              </div>
              <span className="text-white">{Math.round(metrics.gpu.temperature)}°C</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-x-2">
                <Activity className="h-4 w-4 text-blue-400" />
                <span className="text-gray-400">GPU Memory</span>
              </div>
              <span className="text-white">{metrics.gpu.memory.toFixed(1)} GB</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-x-2">
                <HardDrive className="h-4 w-4 text-green-400" />
                <span className="text-gray-400">Disk I/O</span>
              </div>
              <span className="text-white">R: {Math.round(metrics.disk.read)} MB/s</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-x-2">
                <Wifi className="h-4 w-4 text-purple-400" />
                <span className="text-gray-400">Network</span>
              </div>
              <span className="text-white">{metrics.network.download.toFixed(1)} Mbps</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Subscription CTA for Free users */}
      {user.subscriptionTier === 'Free' && (
        <Card className="border-primary-600 bg-gradient-to-r from-primary-900/20 to-primary-800/20">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-white mb-2">Unlock Advanced Features</h3>
            <p className="text-gray-400 mb-4">
              Upgrade to Pro or Elite for advanced monitoring, driver recommendations, and community benchmarks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary px-6 py-2 rounded-md">
                Upgrade to Pro ($5/mo)
              </button>
              <button className="border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black px-6 py-2 rounded-md transition-colors">
                Go Elite ($10/mo)
              </button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Dashboard