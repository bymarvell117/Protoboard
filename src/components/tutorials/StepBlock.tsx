import React from 'react'

interface StepBlockProps {
  number: number
  title: string
  children: React.ReactNode
}

export const StepBlock: React.FC<StepBlockProps> = ({ number, title, children }) => (
  <div className="flex gap-4 mb-6">
    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-900 border border-green-600 flex items-center justify-center text-sm font-bold text-green-300">
      {number}
    </div>
    <div className="flex-1">
      <h3 className="font-semibold text-gray-200 mb-2">{title}</h3>
      <div className="text-gray-400 text-sm leading-relaxed">{children}</div>
    </div>
  </div>
)
