import React from 'react'
import { AlertTriangle, Info, AlertCircle, X } from 'lucide-react'

const AlertNotification = ({ alert, onDismiss, variant = 'info' }) => {
  const variants = {
    info: {
      bg: 'bg-blue-500/10 border-blue-500/20',
      icon: Info,
      iconColor: 'text-blue-400'
    },
    warning: {
      bg: 'bg-yellow-500/10 border-yellow-500/20',
      icon: AlertTriangle,
      iconColor: 'text-yellow-400'
    },
    danger: {
      bg: 'bg-red-500/10 border-red-500/20',
      icon: AlertCircle,
      iconColor: 'text-red-400'
    }
  }

  const config = variants[variant]
  const Icon = config.icon

  return (
    <div className={`rounded-lg border p-4 ${config.bg}`}>
      <div className="flex items-start gap-x-3">
        <Icon className={`h-5 w-5 flex-shrink-0 ${config.iconColor}`} />
        <div className="flex-1">
          <p className="text-sm text-gray-200">{alert.message}</p>
          <p className="mt-1 text-xs text-gray-400">
            {new Date(alert.timestamp).toLocaleTimeString()}
          </p>
        </div>
        {onDismiss && (
          <button
            onClick={() => onDismiss(alert.id)}
            className="flex-shrink-0 text-gray-400 hover:text-gray-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default AlertNotification