import React from 'react'

type Severity = 'caution' | 'danger' | 'destroys-meter' | 'info'

interface WarningBlockProps {
  severity: Severity
  title: string
  children: React.ReactNode
}

const STYLES: Record<Severity, { bg: string; border: string; title: string; icon: string }> = {
  info: { bg: 'bg-blue-950/40', border: 'border-blue-600', title: 'text-blue-300', icon: 'ℹ️' },
  caution: { bg: 'bg-yellow-950/40', border: 'border-yellow-600', title: 'text-yellow-300', icon: '⚠️' },
  danger: { bg: 'bg-orange-950/40', border: 'border-orange-600', title: 'text-orange-300', icon: '🔥' },
  'destroys-meter': { bg: 'bg-red-950/50', border: 'border-red-500', title: 'text-red-300', icon: '💥' },
}

export const WarningBlock: React.FC<WarningBlockProps> = ({ severity, title, children }) => {
  const s = STYLES[severity]
  return (
    <div className={`${s.bg} border-l-4 ${s.border} rounded-r-lg p-4 mb-4`}>
      <div className={`font-bold ${s.title} mb-1 flex items-center gap-2`}>
        <span>{s.icon}</span>
        {title}
      </div>
      <div className="text-sm text-gray-300 leading-relaxed">{children}</div>
    </div>
  )
}
