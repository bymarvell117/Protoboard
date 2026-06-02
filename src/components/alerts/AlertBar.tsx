import React from 'react'
import { useCircuitStore } from '../../store/circuitStore'

export const AlertBar: React.FC = () => {
  const alerts = useCircuitStore(s => s.alerts)
  const dangerAlerts = alerts.filter(a => a.severity === 'danger')

  if (dangerAlerts.length === 0) return null

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-red-950/80 border-b border-red-800 text-red-300 text-xs flex-shrink-0">
      <span className="font-bold animate-pulse">⚠</span>
      <span>{dangerAlerts[0].message}</span>
      {dangerAlerts.length > 1 && (
        <span className="text-red-500">+{dangerAlerts.length - 1} más</span>
      )}
    </div>
  )
}
