import React, { useState } from 'react'
import { useBoardStore, BOARD_LAYOUT } from '../../store/boardStore'

const WIRE_COLORS: Record<string, string> = {
  red: '#ff3333', black: '#333333', yellow: '#ffdd00',
  green: '#00cc44', blue: '#4488ff', white: '#eeeeee', orange: '#ff8800',
}

export const WireTool: React.FC = () => {
  const wireInProgress = useBoardStore(s => s.wireInProgress)
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null)

  if (!wireInProgress) return null

  const from = BOARD_LAYOUT.holes.get(wireInProgress.fromHole)
  if (!from) return null

  const to = mousePos ?? { x: from.x + 20, y: from.y }
  const color = WIRE_COLORS[wireInProgress.color] ?? '#888'

  const dx = to.x - from.x
  const cpx1 = from.x + dx * 0.1
  const cpy1 = from.y - Math.abs(dx) * 0.3
  const cpx2 = to.x - dx * 0.1
  const cpy2 = to.y - Math.abs(dx) * 0.3
  const d = `M ${from.x} ${from.y} C ${cpx1} ${cpy1} ${cpx2} ${cpy2} ${to.x} ${to.y}`

  return (
    <g>
      <rect
        x={0} y={0} width={9999} height={9999} fill="transparent"
        onMouseMove={e => {
          const svg = (e.currentTarget as SVGRectElement).ownerSVGElement!
          const pt = svg.createSVGPoint()
          pt.x = e.clientX; pt.y = e.clientY
          const svgP = pt.matrixTransform(svg.getScreenCTM()!.inverse())
          setMousePos({ x: svgP.x, y: svgP.y })
        }}
      />
      <path d={d} fill="none" stroke={color} strokeWidth={3}
        strokeLinecap="round" strokeDasharray="6,4" opacity={0.75} />
      <circle cx={from.x} cy={from.y} r={5} fill={color} opacity={0.9} />
    </g>
  )
}
