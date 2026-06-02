import React from 'react'
import { useDraggable } from '@dnd-kit/core'
import { useBoardStore, BOARD_LAYOUT } from '../../store/boardStore'
import type { ComponentInstance } from '../../types'
import { COMPONENT_SPECS } from '../../engine/componentSpecs'
import { useCircuitStore } from '../../store/circuitStore'

interface PlacedComponentProps {
  comp: ComponentInstance
}

const PlacedComponent: React.FC<PlacedComponentProps> = ({ comp }) => {
  const { attributes, listeners, setNodeRef: setDragRef, isDragging } = useDraggable({
    id: `board-${comp.id}`,
    data: { source: 'board', componentId: comp.id },
  })

  const selectedId = useBoardStore(s => s.selectedComponentId)
  const selectComponent = useBoardStore(s => s.selectComponent)
  const removeComponent = useBoardStore(s => s.removeComponent)
  const mode = useBoardStore(s => s.mode)
  const alerts = useCircuitStore(s => s.alerts)
  const spec = COMPONENT_SPECS[comp.type]

  const anchor = BOARD_LAYOUT.holes.get(comp.anchorHole)
  if (!anchor) return null

  const pinPositions = comp.pinHoles.map(id => BOARD_LAYOUT.holes.get(id)).filter(Boolean)
  if (pinPositions.length < 1) return null

  const xs = pinPositions.map(p => p!.x)
  const ys = pinPositions.map(p => p!.y)
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2
  const w = Math.max(...xs) - Math.min(...xs) + 14
  const h = 14

  const isSelected = selectedId === comp.id
  const hasAlert = alerts.some(a => a.componentId === comp.id && a.severity === 'danger')
  const hasWarn = alerts.some(a => a.componentId === comp.id && a.severity === 'warning')

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (mode === 'delete') {
      removeComponent(comp.id)
    } else {
      selectComponent(comp.id)
    }
  }

  let borderColor = isSelected ? '#00ff88' : spec.bodyColor
  if (hasAlert) borderColor = '#ff4444'
  else if (hasWarn) borderColor = '#ffc940'

  return (
    <g
      ref={setDragRef as unknown as React.LegacyRef<SVGGElement>}
      {...listeners}
      {...attributes}
      onClick={handleClick}
      style={{ cursor: mode === 'delete' ? 'not-allowed' : 'grab', opacity: isDragging ? 0.4 : 1 }}
    >
      <rect
        x={cx - w / 2} y={cy - h / 2}
        width={w} height={h}
        rx={3}
        fill={spec.bodyColor}
        stroke={borderColor}
        strokeWidth={isSelected ? 2 : 1}
        opacity={0.92}
      />
      {/* Component-specific visuals */}
      {comp.type === 'resistor' && <ResistorStripes cx={cx} cy={cy} w={w} value={comp.value} />}
      {(comp.type === 'led') && <LEDDome cx={cx} cy={cy} spec={spec} />}
      {(comp.type === 'transistor-npn' || comp.type === 'transistor-pnp') && (
        <text x={cx} y={cy + 3} textAnchor="middle" fill="white" fontSize={7} fontFamily="monospace">
          {comp.type === 'transistor-npn' ? 'NPN' : 'PNP'}
        </text>
      )}

      {/* Label */}
      <text x={cx} y={cy - h / 2 - 3} textAnchor="middle"
        fill={isSelected ? '#00ff88' : '#c8e8c8'} fontSize={8} fontFamily="JetBrains Mono, monospace">
        {comp.label}
      </text>

      {/* Alert indicator */}
      {(hasAlert || hasWarn) && (
        <text x={cx + w / 2 - 1} y={cy - h / 2 + 1} textAnchor="end"
          fill={hasAlert ? '#ff4444' : '#ffc940'} fontSize={10}>⚠</text>
      )}

      {/* Pin dots */}
      {pinPositions.map((p, i) => p && (
        <circle key={i} cx={p.x} cy={p.y} r={2}
          fill={isSelected ? '#00ff88' : '#aaffaa'} opacity={0.9} />
      ))}
    </g>
  )
}

const ResistorStripes: React.FC<{ cx: number; cy: number; w: number; value: number }> = ({ cx, cy, w, value }) => {
  const stripeColors = getResistorColors(value)
  const stripeW = 3
  const stripeGap = (w - 10) / 4
  return (
    <g>
      {stripeColors.map((color, i) => (
        <rect key={i}
          x={cx - w / 2 + 8 + i * stripeGap - stripeW / 2}
          y={cy - 5} width={stripeW} height={10}
          fill={color} opacity={0.9} />
      ))}
    </g>
  )
}

const LEDDome: React.FC<{ cx: number; cy: number; spec: { model: { kind: string; ledColor?: string } } }> = ({ cx, cy, spec }) => {
  const color = spec.model.kind === 'led' && spec.model.ledColor ? spec.model.ledColor : '#ff3030'
  return (
    <ellipse cx={cx} cy={cy} rx={5} ry={6}
      fill={color} opacity={0.85}
      stroke={color} strokeWidth={0.5} />
  )
}

function getResistorColors(ohms: number): string[] {
  const bands = ['#000', '#8B4513', '#f00', '#f80', '#ff0', '#0d0', '#00f', '#7B068E', '#888', '#fff']
  if (ohms <= 0) return [bands[0], bands[0], bands[0], bands[9]]
  const exp = Math.floor(Math.log10(ohms)) - 1
  const sig = Math.round(ohms / Math.pow(10, exp))
  const d1 = Math.floor(sig / 10) % 10
  const d2 = sig % 10
  const mult = exp
  const mulBand = mult >= 0 && mult < bands.length ? bands[mult] : bands[0]
  return [bands[d1] || bands[0], bands[d2] || bands[0], mulBand, bands[9]]
}

export const ComponentOverlay: React.FC = () => {
  const components = useBoardStore(s => s.components)
  const componentOrder = useBoardStore(s => s.componentOrder)

  return (
    <g>
      {componentOrder.map(id => {
        const comp = components[id]
        if (!comp) return null
        return <PlacedComponent key={id} comp={comp} />
      })}
    </g>
  )
}
