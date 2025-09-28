import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'
import BenchmarkChart from '../components/BenchmarkChart'
import { Play, Download, Share, Clock, Trophy, Zap } from 'lucide-react'

const Benchmarks = () => {
  const { user, hardwareProfile } = useApp()
  const [selectedBenchmark, setSelectedBenchmark] = useState('geekbench')
  const [isRunning, setIsRunning] = useState(false)
  const [progress, setProgress] = useState(0)

  const availableBenchmarks = [
    {
      id: 'geekbench',
      name: 'Geekbench 6',
      description: 'Cross-platform CPU and GPU performance test',
      category: 'CPU',
      estimatedTime: '3-5 minutes',
      free: true
    },
    {
      id: 'cinebench',
      name: 'Cinebench R23',
      description: 'Cinema 4D rendering performance',
      category: 'CPU',
      estimatedTime: '10 minutes',
      free: false
    },
    {
      id: 'disk',
      name: 'Disk I/O Test',
      description: 'Sequential and random read/write performance',
      category: 'Storage',
      estimatedTime: '2-3 minutes',
      free: true
    },
    {
      id: 'gpu',
      name: 'GPU Compute',
      description: 'OpenCL and CUDA performance benchmarks',
      category: 'GPU',
      estimatedTime: '5-7 minutes',
      free: false
    },
    {
      id: 'memory',
      name: 'Memory Bandwidth',
      description: 'RAM throughput and latency testing',
      category: 'Memory',
      estimatedTime: '1-2 minutes',
      free: false
    }
  ]

  const benchmarkHistory = [
    { name: 'Jan', geekbench: 2840, cinebench: 1950, disk: 3200 },
    { name: 'Feb', geekbench: 2860, cinebench: 1970, disk: 3250 },
    { name: 'Mar', geekbench: 2825, cinebench: 1930, disk: 3180 },
    { name: 'Apr', geekbench: 2880, cinebench: 1990, disk: 3300 },
    { name: 'May', geekbench: 2895, cinebench: 2010, disk: 3280 },
    { name: 'Jun', geekbench: 2910, cinebench: 2025, disk: 3320 }
  ]

  const recentResults = [
    {
      benchmark: 'Geekbench 6',
      score: 2895,
      date: '2024-01-15',
      percentile: 78,
      category: 'CPU'
    },
    {
      benchmark: 'Disk I/O Test',
      score: 3280,
      date: '2024-01-14',
      percentile: 85,
      category: 'Storage'
    },
    {
      benchmark: 'Memory Bandwidth',
      score: 45600,
      date: '2024-01-13',
      percentile: 72,
      category: 'Memory'
    }
  ]

  const runBenchmark = async () => {
    setIsRunning(true)
    setProgress(0)
    
    // Simulate benchmark progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsRunning(false)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 500)
  }

  const isPro = user.subscriptionTier === 'Pro' || user.subscriptionTier === 'Elite'
  const selectedBenchmarkData = availableBenchmarks.find(b => b.id === selectedBenchmark)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Benchmarks</h1>
        <p className="mt-2 text-gray-400">
          Test your system performance and compare with others
        </p>
      </div>

      {/* Benchmark Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <h3 className="text-lg font-semibold text-white mb-4">Available Benchmarks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {availableBenchmarks.map((benchmark) => (
                <div
                  key={benchmark.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedBenchmark === benchmark.id
                      ? 'border-primary-500 bg-primary-500/10'
                      : 'border-dark-600 hover:border-dark-500'
                  }`}
                  onClick={() => setSelectedBenchmark(benchmark.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-white">{benchmark.name}</h4>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs rounded ${
                        benchmark.free ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {benchmark.free ? 'Free' : 'Pro'}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{benchmark.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>{benchmark.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {benchmark.estimatedTime}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <Card variant="elevated">
            <h3 className="text-lg font-semibold text-white mb-4">Run Benchmark</h3>
            {selectedBenchmarkData && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-white">{selectedBenchmarkData.name}</h4>
                  <p className="text-sm text-gray-400 mt-1">{selectedBenchmarkData.description}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Category:</span>
                    <span className="text-white">{selectedBenchmarkData.category}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Est. Time:</span>
                    <span className="text-white">{selectedBenchmarkData.estimatedTime}</span>
                  </div>
                </div>

                {isRunning && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Progress:</span>
                      <span className="text-white">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-dark-700 rounded-full h-2">
                      <div 
                        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <Button
                  variant="primary"
                  className="w-full flex items-center gap-2"
                  onClick={runBenchmark}
                  disabled={isRunning || (!selectedBenchmarkData.free && !isPro)}
                >
                  {isRunning ? (
                    <>
                      <Zap className="h-4 w-4 animate-pulse" />
                      Running...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      Run Benchmark
                    </>
                  )}
                </Button>

                {!selectedBenchmarkData.free && !isPro && (
                  <p className="text-xs text-yellow-400 text-center">
                    Pro subscription required
                  </p>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Performance History */}
      <BenchmarkChart
        data={benchmarkHistory}
        variant="line"
        title="Performance Trends"
        height={300}
      />

      {/* Recent Results */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Recent Results</h3>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Share className="h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-600">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Benchmark</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Score</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Percentile</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Date</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Category</th>
              </tr>
            </thead>
            <tbody>
              {recentResults.map((result, index) => (
                <tr key={index} className="border-b border-dark-700/50 hover:bg-dark-700/30">
                  <td className="py-3 px-4 text-white font-medium">{result.benchmark}</td>
                  <td className="py-3 px-4 text-white">{result.score.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm ${
                        result.percentile >= 80 ? 'text-green-400' :
                        result.percentile >= 60 ? 'text-yellow-400' :
                        'text-gray-400'
                      }`}>
                        {result.percentile}th
                      </span>
                      {result.percentile >= 80 && <Trophy className="h-4 w-4 text-yellow-400" />}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-400">{result.date}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 text-xs rounded bg-primary-500/20 text-primary-400">
                      {result.category}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* System Info */}
      <Card>
        <h3 className="text-lg font-semibold text-white mb-4">Test Configuration</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <span className="text-gray-400 text-sm">CPU</span>
            <p className="text-white font-medium">{hardwareProfile.cpuInfo.model}</p>
          </div>
          <div>
            <span className="text-gray-400 text-sm">GPU</span>
            <p className="text-white font-medium">{hardwareProfile.gpuInfo.model}</p>
          </div>
          <div>
            <span className="text-gray-400 text-sm">RAM</span>
            <p className="text-white font-medium">{hardwareProfile.ramInfo.total}</p>
          </div>
          <div>
            <span className="text-gray-400 text-sm">OS</span>
            <p className="text-white font-medium">{hardwareProfile.osInfo.distro}</p>
          </div>
        </div>
      </Card>

      {/* Pro Features CTA */}
      {!isPro && (
        <Card className="border-primary-600 bg-gradient-to-r from-primary-900/20 to-primary-800/20">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-white mb-2">Unlock Advanced Benchmarks</h3>
            <p className="text-gray-400 mb-4">
              Access Cinebench, GPU compute tests, memory benchmarks, and detailed performance analytics.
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

export default Benchmarks