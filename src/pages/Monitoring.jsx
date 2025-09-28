import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import MetricDisplay from '../components/MetricDisplay'
import BenchmarkChart from '../components/BenchmarkChart'
import Button from '../components/Button'
import AlertNotification from '../components/AlertNotification'
import { 
  Cpu, 
  HardDrive, 
  Activity, 
  Thermometer, 
  Zap, 
  Wifi,
  Settings,
  Bell,
  Play,
  Pause
} from 'lucide-react'

const Monitoring = () => {
  const { metrics, alerts, user } = useApp()
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [alertThresholds, setAlertThresholds] = useState({
    cpuTemp: 70,
    cpuUsage: 80,
    ramUsage: 85,
    diskUsage: 90
  })

  // Generate historical data for charts
  const generateHistoricalData = (baseValue, variance = 10, points = 20) => {
    return Array.from({ length: points }, (_, i) => ({
      name: `${i * 5}m`,
      value: Math.max(0, baseValue + (Math.random() - 0.5) * variance)
    }))
  }

  const cpuTempHistory = generateHistoricalData(metrics.cpu.temperature, 8)
  const cpuUsageHistory = generateHistoricalData(metrics.cpu.usage, 15)
  const ramUsageHistory = generateHistoricalData(metrics.ram.usage, 5)
  const networkHistory = generateHistoricalData(metrics.network.download, 20)

  const getMetricStatus = (value, threshold) => {
    if (value > threshold) return 'danger'
    if (value > threshold * 0.8) return 'warning'
    return 'normal'
  }

  const isPro = user.subscriptionTier === 'Pro' || user.subscriptionTier === 'Elite'

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Hardware Monitoring</h1>
          <p className="mt-2 text-gray-400">
            Real-time system metrics and performance tracking
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center gap-4">
          <Button
            variant={isMonitoring ? 'destructive' : 'primary'}
            onClick={() => setIsMonitoring(!isMonitoring)}
            className="flex items-center gap-2"
          >
            {isMonitoring ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isMonitoring ? 'Pause' : 'Start'} Monitoring
          </Button>
          {isPro && (
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Configure
            </Button>
          )}
        </div>
      </div>

      {/* Monitoring Status */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`h-3 w-3 rounded-full ${isMonitoring ? 'bg-green-400 status-dot' : 'bg-gray-500'}`} />
            <span className="text-white font-medium">
              {isMonitoring ? 'Active Monitoring' : 'Monitoring Paused'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Bell className="h-4 w-4" />
            {alerts.length} active alerts
          </div>
        </div>
      </Card>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricDisplay
          title="CPU Temperature"
          value={Math.round(metrics.cpu.temperature)}
          unit="°C"
          status={getMetricStatus(metrics.cpu.temperature, alertThresholds.cpuTemp)}
          icon={Thermometer}
          variant="withTrendIndicator"
          trend={{ direction: 'stable', value: '0.2°C' }}
        />
        
        <MetricDisplay
          title="CPU Usage"
          value={Math.round(metrics.cpu.usage)}
          unit="%"
          status={getMetricStatus(metrics.cpu.usage, alertThresholds.cpuUsage)}
          icon={Cpu}
          variant="withTrendIndicator"
          trend={{ direction: 'down', value: '2%' }}
        />
        
        <MetricDisplay
          title="RAM Usage"
          value={Math.round(metrics.ram.usage)}
          unit="%"
          status={getMetricStatus(metrics.ram.usage, alertThresholds.ramUsage)}
          icon={Activity}
          variant="withTrendIndicator"
          trend={{ direction: 'up', value: '1%' }}
        />
        
        <MetricDisplay
          title="GPU Temperature"
          value={Math.round(metrics.gpu.temperature)}
          unit="°C"
          status="normal"
          icon={Zap}
        />
      </div>

      {/* Historical Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BenchmarkChart
          data={cpuTempHistory}
          variant="line"
          title="CPU Temperature History"
          height={250}
        />
        
        <BenchmarkChart
          data={cpuUsageHistory}
          variant="line"
          title="CPU Usage History"
          height={250}
        />
        
        <BenchmarkChart
          data={ramUsageHistory}
          variant="line"
          title="RAM Usage History"
          height={250}
        />
        
        <BenchmarkChart
          data={networkHistory}
          variant="line"
          title="Network Activity"
          height={250}
        />
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="elevated">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Cpu className="h-5 w-5" />
            CPU Details
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <MetricDisplay
                title="Core 0"
                value={Math.round(metrics.cpu.usage + Math.random() * 10)}
                unit="%"
                status="normal"
              />
              <MetricDisplay
                title="Core 1"
                value={Math.round(metrics.cpu.usage + Math.random() * 10)}
                unit="%"
                status="normal"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <MetricDisplay
                title="Core 2"
                value={Math.round(metrics.cpu.usage + Math.random() * 10)}
                unit="%"
                status="warning"
              />
              <MetricDisplay
                title="Core 3"
                value={Math.round(metrics.cpu.usage + Math.random() * 10)}
                unit="%"
                status="normal"
              />
            </div>
          </div>
        </Card>

        <Card variant="elevated">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <HardDrive className="h-5 w-5" />
            Storage & Network
          </h3>
          <div className="space-y-4">
            <MetricDisplay
              title="Disk Read"
              value={Math.round(metrics.disk.read)}
              unit="MB/s"
              status="normal"
            />
            <MetricDisplay
              title="Disk Write"
              value={Math.round(metrics.disk.write)}
              unit="MB/s"
              status="normal"
            />
            <MetricDisplay
              title="Network Down"
              value={metrics.network.download.toFixed(1)}
              unit="Mbps"
              status="normal"
            />
            <MetricDisplay
              title="Network Up"
              value={metrics.network.upload.toFixed(1)}
              unit="Mbps"
              status="normal"
            />
          </div>
        </Card>
      </div>

      {/* Active Alerts */}
      {alerts.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-white mb-4">Active Alerts</h3>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <AlertNotification key={alert.id} alert={alert} variant="info" />
            ))}
          </div>
        </Card>
      )}

      {/* Pro Features CTA for Free users */}
      {!isPro && (
        <Card className="border-primary-600 bg-gradient-to-r from-primary-900/20 to-primary-800/20">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-white mb-2">Unlock Advanced Monitoring</h3>
            <p className="text-gray-400 mb-4">
              Upgrade to Pro for custom alert thresholds, historical data exports, and advanced monitoring features.
            </p>
            <Button variant="primary">
              Upgrade to Pro - $5/month
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Monitoring