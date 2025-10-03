import React, { useEffect } from 'react'
import { X, CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react'
import { cn } from '../../lib/utils'

const toastIcons = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
}

const toastStyles = {
  success: "border-green-500 bg-green-500/10 text-green-400",
  error: "border-red-500 bg-red-500/10 text-red-400",
  warning: "border-yellow-500 bg-yellow-500/10 text-yellow-400",
  info: "border-blue-500 bg-blue-500/10 text-blue-400",
}

export const Toast = ({ type = 'info', message, onClose, duration = 3000 }) => {
  const Icon = toastIcons[type]

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  return (
    <div className={cn(
      "flex items-center gap-3 p-4 rounded-lg border shadow-card animate-slide-in min-w-[300px]",
      toastStyles[type]
    )}>
      <Icon className="h-5 w-5 flex-shrink-0" />
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button
        onClick={onClose}
        className="flex-shrink-0 p-1 hover:bg-white/10 rounded"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}