import React from 'react'
import { useDroppable } from '@dnd-kit/core'
import type { HolePosition, HoleState } from '../../types'
import { useBoardStore } from '../../store/boardStore'

interface HoleProps {
  pos: HolePosition
  state: HoleState
}

export const Hole: React.FC<HoleProps> = ({ pos, state }) => {
  const { isOver, setNodeRef: setDropRef } = useDroppable({ id: pos.id, data: { holeId: pos.id } })
  const mode = useBoardStore(s => s.mode)
  const startWire = useBoardStore(s => s.startWire)
  const finishWire = useBoardStore(s => s.finishWire)
  const wireInProgress = useBoardStore(s => s.wireInProgress)
  const removeComponent = useBoardStore(s => s.removeComponent)
  const selectComponent = useBoardStore(s => s.selectComponent)
  const highlightNet = useBoardStore(s => s.highlightNet)
  const clearHighlights = useBoardStore(s => s.clearHighlights)

  const handleClick = () => {
    if (mode === 'wire') {
      if (!wireInProgress) {
        startWire(pos.id)
      } else {
        finishWire(pos.id)
      }
    } else if (mode === 'delete' && state.componentId) {
      removeComponent(state.componentId)
    } else if (mode === 'select' && state.componentId) {
      selectComponent(state.componentId)
    }
  }

  const r = pos.isRail ? 3.5 : 4

  let fill = '#0d1a0d'
  if (state.highlighted) fill = 'rgba(0,255,136,0.5)'
  if (isOver) fill = 'rgba(255,200,0,0.7)'
  if (state.occupied) fill = '#1a3a1a'
  if (wireInProgress && !wireInProgress && pos.id === wireInProgress) fill = '#ff8800'

  const strokeColor = pos.isRail
    ? (pos.railType?.includes('pos') ? '#cc2200' : '#002266')
    : '#2d4a2d'

  return (
    <circle
      ref={setDropRef as unknown as React.LegacyRef<SVGCircleElement>}
      cx={pos.x}
      cy={pos.y}
      r={r}
      fill={fill}
      stroke={strokeColor}
      strokeWidth={1}
      style={{ cursor: mode === 'select' ? 'pointer' : 'crosshair' }}
      onClick={handleClick}
      onMouseEnter={() => highlightNet(pos.id)}
      onMouseLeave={() => clearHighlights()}
    />
  )
}
