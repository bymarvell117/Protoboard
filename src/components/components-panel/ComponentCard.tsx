import React from 'react'
import { useDraggable } from '@dnd-kit/core'
import type { ComponentSpec } from '../../types'

interface ComponentCardProps {
  spec: ComponentSpec
  isSelected: boolean
  onClick: () => void
}

export const ComponentCard: React.FC<ComponentCardProps> = ({ spec, isSelected, onClick }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `library-${spec.type}`,
    data: { source: 'library', componentType: spec.type },
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={onClick}
      className={`
        flex items-center gap-3 p-3 rounded-lg border cursor-grab active:cursor-grabbing
        transition-all duration-150 select-none
        ${isSelected
          ? 'border-green-500 bg-green-950/40'
          : 'border-gray-700 bg-gray-900/60 hover:border-gray-500 hover:bg-gray-800/60'
        }
        ${isDragging ? 'opacity-40 scale-95' : ''}
      `}
    >
      {/* Color swatch */}
      <div
        className="w-8 h-8 rounded flex-shrink-0 flex items-center justify-center text-xs font-bold text-white"
        style={{ backgroundColor: spec.bodyColor }}
      >
        {spec.label[0]}
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-gray-200 truncate">{spec.label}</div>
        <div className="text-xs text-gray-500 truncate">{spec.description}</div>
      </div>

      <div className="text-xs font-mono text-gray-600 flex-shrink-0">
        {spec.pinCount}p
      </div>
    </div>
  )
}
