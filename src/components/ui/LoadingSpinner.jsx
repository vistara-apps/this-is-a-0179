import React from 'react'
import { cn } from '../../lib/utils'

export const LoadingSpinner = ({ size = "default", className, ...props }) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    default: "h-6 w-6",
    lg: "h-8 w-8"
  }

  return (
    <div
      className={cn(
        "animate-spin rounded-full border-2 border-muted-foreground border-t-primary",
        sizeClasses[size],
        className
      )}
      {...props}
    />
  )
}