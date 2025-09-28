import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const MetricDisplay = ({ 
  title, 
  value, 
  unit = '', 
  trend, 
  variant = 'default',
  status = 'normal',
  icon: Icon 
}) => {
  const statusColors = {
    normal: 'text-gray-300',
    warning: 'text-yellow-400',
    danger: 'text-red-400',
    good: 'text-green-400'
  }

  const trendIcons = {
    up: TrendingUp,
    down: TrendingDown,
    stable: Minus
  }

  const TrendIcon = trend ? trendIcons[trend.direction] : null

  return (
    <div className="metric-card rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          {Icon && <Icon className="h-4 w-4 text-gray-400" />}
          <span className="text-sm text-gray-400">{title}</span>
        </div>
        {TrendIcon && (
          <div className="flex items-center gap-x-1">
            <TrendIcon className={`h-3 w-3 ${
              trend.direction === 'up' ? 'text-red-400' : 
              trend.direction === 'down' ? 'text-green-400' : 
              'text-gray-400'
            }`} />
            <span className="text-xs text-gray-400">{trend.value}</span>
          </div>
        )}
      </div>
      
      <div className="mt-2">
        <div className="flex items-baseline gap-x-1">
          <span className={`text-2xl font-semibold ${statusColors[status]}`}>
            {value}
          </span>
          {unit && (
            <span className="text-sm text-gray-400">{unit}</span>
          )}
        </div>
        
        {variant === 'withTrendIndicator' && trend && (
          <div className="mt-1">
            <span className={`text-xs ${
              trend.direction === 'up' ? 'text-red-400' : 
              trend.direction === 'down' ? 'text-green-400' : 
              'text-gray-400'
            }`}>
              {trend.direction === 'up' ? '+' : trend.direction === 'down' ? '-' : ''}{trend.value}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default MetricDisplay