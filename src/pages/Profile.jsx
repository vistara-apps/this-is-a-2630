import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'
import { 
  User, 
  Settings, 
  Bell, 
  Download, 
  Shield, 
  CreditCard,
  Monitor,
  Award,
  Crown
} from 'lucide-react'

const Profile = () => {
  const { user, hardwareProfile } = useApp()
  const [activeTab, setActiveTab] = useState('profile')

  const subscriptionFeatures = {
    Free: [
      'Basic hardware monitoring',
      'Limited benchmark runs (5/month)',
      'Basic system information',
      'Community forums access'
    ],
    Pro: [
      'Advanced hardware monitoring',
      'Unlimited benchmark runs',
      'Driver recommendations',
      'Historical data (6 months)',
      'Export capabilities',
      'Email alerts',
      'Priority support'
    ],
    Elite: [
      'All Pro features',
      'Community leaderboards',
      'Performance analytics',
      'System optimization guides',
      'Beta feature access',
      'Historical data (unlimited)',
      'Phone support'
    ]
  }

  const achievements = [
    { name: 'First Benchmark', description: 'Complete your first benchmark run', earned: true, date: '2024-01-10' },
    { name: 'Performance Pro', description: 'Run 50 benchmarks', earned: true, date: '2024-01-12' },
    { name: 'Hardware Expert', description: 'Update hardware profile 5 times', earned: false },
    { name: 'Community Member', description: 'Submit to community leaderboards', earned: true, date: '2024-01-15' },
    { name: 'Optimization Master', description: 'Apply 10 system optimizations', earned: false },
    { name: 'Elite Member', description: 'Maintain Elite subscription for 6 months', earned: false }
  ]

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'subscription', name: 'Subscription', icon: CreditCard },
    { id: 'hardware', name: 'Hardware', icon: Monitor },
    { id: 'achievements', name: 'Achievements', icon: Award },
    { id: 'settings', name: 'Settings', icon: Settings }
  ]

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Elite': return 'text-yellow-400'
      case 'Pro': return 'text-blue-400'
      default: return 'text-gray-400'
    }
  }

  const getTierIcon = (tier) => {
    return tier === 'Elite' ? Crown : tier === 'Pro' ? Award : Shield
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Profile</h1>
          <p className="mt-2 text-gray-400">
            Manage your account settings and preferences
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
            user.subscriptionTier === 'Elite' ? 'bg-yellow-500/20 text-yellow-400' :
            user.subscriptionTier === 'Pro' ? 'bg-blue-500/20 text-blue-400' :
            'bg-gray-500/20 text-gray-400'
          }`}>
            {React.createElement(getTierIcon(user.subscriptionTier), { className: 'h-4 w-4' })}
            {user.subscriptionTier} Member
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-dark-700">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 whitespace-nowrap ${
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

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <h3 className="text-lg font-semibold text-white mb-6">Personal Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                <input
                  type="email"
                  value={user.email}
                  className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Member Since</label>
                <input
                  type="text"
                  value={new Date(user.createdAt).toLocaleDateString()}
                  className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Subscription Tier</label>
                <div className="flex items-center gap-3">
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
                    user.subscriptionTier === 'Elite' ? 'border-yellow-500 bg-yellow-500/10' :
                    user.subscriptionTier === 'Pro' ? 'border-blue-500 bg-blue-500/10' :
                    'border-gray-500 bg-gray-500/10'
                  }`}>
                    {React.createElement(getTierIcon(user.subscriptionTier), { className: 'h-4 w-4' })}
                    <span className={getTierColor(user.subscriptionTier)}>{user.subscriptionTier}</span>
                  </div>
                  {user.subscriptionTier !== 'Elite' && (
                    <Button variant="outline" size="sm">
                      Upgrade
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-white mb-6">Account Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-dark-700">
                <span className="text-gray-400">Total Benchmark Runs</span>
                <span className="text-white font-medium">156</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-dark-700">
                <span className="text-gray-400">Best Performance Score</span>
                <span className="text-white font-medium">2,895</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-dark-700">
                <span className="text-gray-400">Community Rank</span>
                <span className="text-white font-medium">#12 Global</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-dark-700">
                <span className="text-gray-400">Achievements Earned</span>
                <span className="text-white font-medium">3 / 6</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-400">Data Exports</span>
                <span className="text-white font-medium">12 this month</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Subscription Tab */}
      {activeTab === 'subscription' && (
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-white mb-6">Current Subscription</h3>
            <div className="flex items-center justify-between p-4 bg-dark-700 rounded-lg">
              <div className="flex items-center gap-3">
                {React.createElement(getTierIcon(user.subscriptionTier), { 
                  className: `h-6 w-6 ${getTierColor(user.subscriptionTier)}` 
                })}
                <div>
                  <h4 className="text-white font-medium">{user.subscriptionTier} Plan</h4>
                  <p className="text-gray-400 text-sm">
                    {user.subscriptionTier === 'Elite' ? '$10/month' : 
                     user.subscriptionTier === 'Pro' ? '$5/month' : 'Free'}
                  </p>
                </div>
              </div>
              <Button variant="outline">Manage Billing</Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(subscriptionFeatures).map(([tier, features]) => (
              <Card 
                key={tier} 
                className={user.subscriptionTier === tier ? 'border-primary-500 bg-primary-500/5' : ''}
              >
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {React.createElement(getTierIcon(tier), { 
                      className: `h-6 w-6 ${getTierColor(tier)}` 
                    })}
                    <h3 className="text-lg font-semibold text-white">{tier}</h3>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {tier === 'Elite' ? '$10' : tier === 'Pro' ? '$5' : '$0'}
                    <span className="text-sm text-gray-400 font-normal">/month</span>
                  </p>
                </div>
                
                <ul className="space-y-2 mb-6">
                  {features.map((feature, index) => (
                    <li key={index} className="text-sm text-gray-400 flex items-center gap-2">
                      <div className="h-1.5 w-1.5 bg-primary-500 rounded-full flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {user.subscriptionTier === tier ? (
                  <div className="text-center text-sm text-primary-400 font-medium">Current Plan</div>
                ) : tier === 'Free' && user.subscriptionTier !== 'Free' ? (
                  <Button variant="outline" className="w-full" disabled>
                    Downgrade
                  </Button>
                ) : (
                  <Button 
                    variant={tier === 'Elite' ? 'primary' : 'outline'} 
                    className="w-full"
                  >
                    {tier === 'Free' ? 'Downgrade' : 'Upgrade'}
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Hardware Tab */}
      {activeTab === 'hardware' && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Hardware Profile</h3>
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Update Profile
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">CPU</label>
                <div className="bg-dark-700 rounded-lg p-3">
                  <div className="text-white font-medium">{hardwareProfile.cpuInfo.model}</div>
                  <div className="text-sm text-gray-400">
                    {hardwareProfile.cpuInfo.cores} cores, {hardwareProfile.cpuInfo.threads} threads
                  </div>
                  <div className="text-sm text-gray-400">
                    Base: {hardwareProfile.cpuInfo.baseSpeed}GHz, Max: {hardwareProfile.cpuInfo.maxSpeed}GHz
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">GPU</label>
                <div className="bg-dark-700 rounded-lg p-3">
                  <div className="text-white font-medium">{hardwareProfile.gpuInfo.model}</div>
                  <div className="text-sm text-gray-400">{hardwareProfile.gpuInfo.memory}</div>
                  <div className="text-sm text-gray-400">Driver: {hardwareProfile.gpuInfo.driver}</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Memory</label>
                <div className="bg-dark-700 rounded-lg p-3">
                  <div className="text-white font-medium">{hardwareProfile.ramInfo.total}</div>
                  <div className="text-sm text-gray-400">{hardwareProfile.ramInfo.type}</div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Storage</label>
                <div className="bg-dark-700 rounded-lg p-3">
                  <div className="text-white font-medium">{hardwareProfile.diskInfo.primary}</div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Operating System</label>
                <div className="bg-dark-700 rounded-lg p-3">
                  <div className="text-white font-medium">{hardwareProfile.osInfo.distro}</div>
                  <div className="text-sm text-gray-400">Kernel: {hardwareProfile.osInfo.kernel}</div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Achievements Tab */}
      {activeTab === 'achievements' && (
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-white mb-6">Achievement Progress</h3>
            <div className="flex items-center justify-between mb-6">
              <span className="text-gray-400">3 of 6 achievements earned</span>
              <div className="w-1/3 bg-dark-700 rounded-full h-2">
                <div className="bg-primary-500 h-2 rounded-full w-1/2" />
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <Card key={index} className={achievement.earned ? 'border-green-500 bg-green-500/5' : ''}>
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
                    achievement.earned ? 'bg-green-500' : 'bg-dark-600'
                  }`}>
                    {achievement.earned ? (
                      <Award className="h-6 w-6 text-white" />
                    ) : (
                      <Award className="h-6 w-6 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-medium">{achievement.name}</h4>
                    <p className="text-gray-400 text-sm">{achievement.description}</p>
                    {achievement.earned && achievement.date && (
                      <p className="text-green-400 text-xs mt-1">
                        Earned on {new Date(achievement.date).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-white mb-6">Notification Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Hardware Alerts</div>
                  <div className="text-gray-400 text-sm">Get notified about temperature and performance issues</div>
                </div>
                <input type="checkbox" className="toggle" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Driver Updates</div>
                  <div className="text-gray-400 text-sm">Notifications about new driver releases</div>
                </div>
                <input type="checkbox" className="toggle" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Community Updates</div>
                  <div className="text-gray-400 text-sm">Leaderboard changes and community features</div>
                </div>
                <input type="checkbox" className="toggle" />
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-white mb-6">Data & Privacy</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Anonymous Data Sharing</div>
                  <div className="text-gray-400 text-sm">Help improve the platform by sharing anonymous benchmark data</div>
                </div>
                <input type="checkbox" className="toggle" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Community Leaderboards</div>
                  <div className="text-gray-400 text-sm">Include your results in community rankings</div>
                </div>
                <input type="checkbox" className="toggle" defaultChecked />
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-white mb-6">Account Actions</h3>
            <div className="space-y-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export My Data
              </Button>
              <Button variant="destructive" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Delete Account
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Profile