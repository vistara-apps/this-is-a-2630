import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'
import BenchmarkChart from '../components/BenchmarkChart'
import { Trophy, Users, TrendingUp, Star, Award, Crown } from 'lucide-react'

const Community = () => {
  const { user } = useApp()
  const [activeCategory, setActiveCategory] = useState('overall')

  // Elite feature check
  const isElite = user.subscriptionTier === 'Elite'

  const leaderboardData = [
    {
      rank: 1,
      username: 'LinuxMaster2024',
      score: 3420,
      hardware: 'AMD Ryzen 9 7950X + RTX 4090',
      location: 'Germany',
      badges: ['🏆', '⭐', '🔥']
    },
    {
      rank: 2,
      username: 'BenchmarkKing',
      score: 3385,
      hardware: 'Intel i9-14900K + RTX 4080',
      location: 'USA',
      badges: ['🥈', '⭐']
    },
    {
      rank: 3,
      username: 'PerformanceGuru',
      score: 3201,
      hardware: 'AMD Ryzen 7 7800X3D + RTX 4070 Ti',
      location: 'Canada',
      badges: ['🥉']
    },
    {
      rank: 4,
      username: 'TechEnthusiast',
      score: 3180,
      hardware: 'Intel i7-13700K + RTX 4070',
      location: 'UK',
      badges: ['⭐']
    },
    {
      rank: 12,
      username: 'You',
      score: 2895,
      hardware: 'AMD Ryzen 9 7950X + RTX 4080',
      location: 'Your Location',
      badges: [],
      isCurrentUser: true
    }
  ]

  const categories = [
    { id: 'overall', name: 'Overall Performance', icon: Trophy },
    { id: 'cpu', name: 'CPU Performance', icon: TrendingUp },
    { id: 'gpu', name: 'GPU Performance', icon: Star },
    { id: 'gaming', name: 'Gaming Performance', icon: Award }
  ]

  const popularConfigs = [
    {
      name: 'High-End Gaming',
      avgScore: 3200,
      users: 1247,
      components: ['RTX 4080+', 'Ryzen 7/9 or i7/i9', '32GB+ RAM'],
      trend: '+5.2%'
    },
    {
      name: 'Budget Performance',
      avgScore: 2400,
      users: 3891,
      components: ['RTX 4060/4070', 'Ryzen 5 or i5', '16GB RAM'],
      trend: '+3.8%'
    },
    {
      name: 'Workstation',
      avgScore: 3850,
      users: 456,
      components: ['RTX 4090/A6000', 'Threadripper/Xeon', '64GB+ RAM'],
      trend: '+7.1%'
    }
  ]

  const communityInsights = [
    {
      title: 'Most Popular GPU',
      value: 'RTX 4070',
      percentage: '23.4%',
      description: 'of community members'
    },
    {
      title: 'Average RAM',
      value: '24GB',
      percentage: '+12%',
      description: 'from last year'
    },
    {
      title: 'Top Linux Distro',
      value: 'Ubuntu 22.04',
      percentage: '34.2%',
      description: 'of users'
    },
    {
      title: 'Performance Trend',
      value: '+8.3%',
      percentage: 'YoY',
      description: 'average improvement'
    }
  ]

  const trendData = [
    { name: 'Jan', community: 2840, you: 2750 },
    { name: 'Feb', community: 2860, you: 2780 },
    { name: 'Mar', community: 2825, you: 2825 },
    { name: 'Apr', community: 2880, you: 2850 },
    { name: 'May', community: 2895, you: 2870 },
    { name: 'Jun', community: 2910, you: 2895 }
  ]

  if (!isElite) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Community Leaderboards</h1>
          <p className="mt-2 text-gray-400">
            Compare your performance with the global community
          </p>
        </div>

        <Card className="border-yellow-600 bg-gradient-to-r from-yellow-900/20 to-yellow-800/20 text-center py-12">
          <Crown className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Elite Feature</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Access community leaderboards, performance comparisons, and insights from thousands of Linux users worldwide. 
            See how your system stacks up and discover optimal configurations.
          </p>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left max-w-4xl mx-auto mb-6">
              <div className="bg-dark-800/50 rounded-lg p-4">
                <Trophy className="h-6 w-6 text-yellow-400 mb-2" />
                <h3 className="text-white font-medium">Global Rankings</h3>
                <p className="text-gray-400 text-sm">Compare with 50K+ users</p>
              </div>
              <div className="bg-dark-800/50 rounded-lg p-4">
                <Users className="h-6 w-6 text-blue-400 mb-2" />
                <h3 className="text-white font-medium">Hardware Insights</h3>
                <p className="text-gray-400 text-sm">Popular configurations</p>
              </div>
              <div className="bg-dark-800/50 rounded-lg p-4">
                <TrendingUp className="h-6 w-6 text-green-400 mb-2" />
                <h3 className="text-white font-medium">Performance Trends</h3>
                <p className="text-gray-400 text-sm">Track improvements</p>
              </div>
            </div>
            <Button variant="primary" className="px-8 py-3 text-lg">
              Upgrade to Elite - $10/month
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Community Leaderboards</h1>
          <p className="mt-2 text-gray-400">
            Compare your performance with the global community
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className="flex items-center gap-2 bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">
            <Crown className="h-4 w-4" />
            Elite Member
          </div>
        </div>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {communityInsights.map((insight, index) => (
          <Card key={index}>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">{insight.value}</div>
              <div className="text-sm text-gray-400 mb-1">{insight.title}</div>
              <div className="text-xs text-green-400">{insight.percentage} {insight.description}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Category Tabs */}
      <div className="border-b border-dark-700">
        <nav className="-mb-px flex space-x-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeCategory === category.id
                  ? 'border-primary-500 text-primary-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
              }`}
            >
              <category.icon className="h-4 w-4" />
              {category.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Performance Comparison Chart */}
      <BenchmarkChart
        data={trendData}
        variant="line"
        title="Performance vs Community Average"
        height={300}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Leaderboard */}
        <Card variant="elevated">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-400" />
              Global Leaderboard
            </h3>
            <span className="text-sm text-gray-400">50,247 participants</span>
          </div>
          
          <div className="space-y-3">
            {leaderboardData.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  entry.isCurrentUser 
                    ? 'bg-primary-500/20 border border-primary-500' 
                    : 'bg-dark-700/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    entry.rank === 1 ? 'bg-yellow-500 text-black' :
                    entry.rank === 2 ? 'bg-gray-400 text-black' :
                    entry.rank === 3 ? 'bg-amber-600 text-black' :
                    'bg-dark-600 text-gray-300'
                  }`}>
                    {entry.rank}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${entry.isCurrentUser ? 'text-primary-400' : 'text-white'}`}>
                        {entry.username}
                      </span>
                      <div className="flex gap-1">
                        {entry.badges.map((badge, index) => (
                          <span key={index} className="text-sm">{badge}</span>
                        ))}
                      </div>
                    </div>
                    <div className="text-xs text-gray-400">{entry.hardware}</div>
                    <div className="text-xs text-gray-500">{entry.location}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-white">{entry.score.toLocaleString()}</div>
                  <div className="text-xs text-gray-400">points</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Popular Configurations */}
        <Card variant="elevated">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-400" />
            Popular Configurations
          </h3>
          
          <div className="space-y-4">
            {popularConfigs.map((config, index) => (
              <div key={index} className="bg-dark-700/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-white">{config.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-green-400 text-sm">{config.trend}</span>
                    <TrendingUp className="h-3 w-3 text-green-400" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <span className="text-gray-400 text-sm">Avg Score</span>
                    <div className="text-white font-medium">{config.avgScore.toLocaleString()}</div>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Users</span>
                    <div className="text-white font-medium">{config.users.toLocaleString()}</div>
                  </div>
                </div>
                
                <div>
                  <span className="text-gray-400 text-sm">Typical Components:</span>
                  <div className="mt-1 space-y-1">
                    {config.components.map((component, idx) => (
                      <div key={idx} className="text-white text-sm">• {component}</div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Your Stats */}
      <Card>
        <h3 className="text-lg font-semibold text-white mb-4">Your Community Stats</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400">12th</div>
            <div className="text-gray-400">Global Rank</div>
            <div className="text-green-400 text-sm">↑ 3 this week</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">2,895</div>
            <div className="text-gray-400">Best Score</div>
            <div className="text-green-400 text-sm">Top 15%</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">⭐</div>
            <div className="text-gray-400">Achievements</div>
            <div className="text-gray-500 text-sm">5 earned</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">156</div>
            <div className="text-gray-400">Benchmark Runs</div>
            <div className="text-gray-500 text-sm">This month</div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Community