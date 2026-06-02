import React from 'react'
import { BOARD_LAYOUT } from '../../store/boardStore'
import { useBoardStore } from '../../store/boardStore'
import { Hole } from './Hole'

const ROWS_TOP = ['a', 'b', 'c', 'd', 'e']
const ROWS_BOT = ['f', 'g', 'h', 'i', 'j']
const COLS = 30

export const MainGrid: React.FC = () => {
  const holes = useBoardStore(s => s.holes)

  const topHoles = ROWS_TOP.flatMap(row =>
    Array.from({ length: COLS }, (_, i) => `${row}${i + 1}`)
  )
  const botHoles = ROWS_BOT.flatMap(row =>
    Array.from({ length: COLS }, (_, i) => `${row}${i + 1}`)
  )

  const allHoleIds = [...topHoles, ...botHoles]

  return (
    <g>
      {allHoleIds.map(id => {
        const pos = BOARD_LAYOUT.holes.get(id)
        if (!pos) return null
        return (
          <Hole
            key={id}
            pos={pos}
            state={holes[id] ?? { id, occupied: false, highlighted: false }}
          />
        )
      })}
    </g>
  )
}
