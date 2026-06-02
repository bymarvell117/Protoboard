import React from 'react'
import { BOARD_LAYOUT } from '../../store/boardStore'
import { useBoardStore } from '../../store/boardStore'
import { Hole } from './Hole'
import type { HolePosition } from '../../types'

interface PowerRailProps {
  type: 'top-pos' | 'top-neg' | 'bot-pos' | 'bot-neg'
}

export const PowerRail: React.FC<PowerRailProps> = ({ type }) => {
  const holes = useBoardStore(s => s.holes)

  const railHoles: HolePosition[] = Array.from(BOARD_LAYOUT.holes.values())
    .filter((h): h is HolePosition => h.railType === type)
    .sort((a, b) => a.col - b.col)

  if (railHoles.length === 0) return null

  const xs = railHoles.map(h => h.x)
  const y = railHoles[0].y
  const x1 = Math.min(...xs) - 8
  const x2 = Math.max(...xs) + 8
  const isPos = type.includes('pos')
  const railColor = isPos ? '#cc220033' : '#00228833'
  const lineColor = isPos ? '#cc2200' : '#002288'

  return (
    <g>
      <rect x={x1} y={y - 8} width={x2 - x1} height={16}
        rx={4} fill={railColor} stroke={lineColor} strokeWidth={0.5} />
      <line x1={x1} y1={y} x2={x2} y2={y}
        stroke={lineColor} strokeWidth={1} strokeDasharray={isPos ? '0' : '3,3'} />
      {railHoles.map(pos => (
        <Hole key={pos.id} pos={pos} state={holes[pos.id] ?? { id: pos.id, occupied: false, highlighted: false }} />
      ))}
    </g>
  )
}
