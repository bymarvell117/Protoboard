import React, { useRef, useState, useCallback } from 'react'
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { getBoardSVGSize } from '../../engine/boardGeometry'
import { useBoardStore } from '../../store/boardStore'
import { PowerRail } from './PowerRail'
import { MainGrid } from './MainGrid'
import { WireLayer } from './WireLayer'
import { WireTool } from './WireTool'
import { ComponentOverlay } from './ComponentOverlay'
import { BoardLabels } from './BoardLabels'
import type { ComponentType } from '../../types'

const { width, height } = getBoardSVGSize()

const BOARD_BG_PADDING = 20

export const Protoboard: React.FC = () => {
  const placeComponent = useBoardStore(s => s.placeComponent)
  const moveComponent = useBoardStore(s => s.moveComponent)
  const selectComponent = useBoardStore(s => s.selectComponent)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  )

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return

    const activeData = active.data.current as Record<string, unknown>
    const overData = over.data.current as Record<string, unknown>
    const holeId = overData?.holeId as string | undefined
    if (!holeId) return

    if (activeData?.source === 'library') {
      placeComponent(activeData.componentType as ComponentType, holeId)
    } else if (activeData?.source === 'board') {
      moveComponent(activeData.componentId as string, holeId)
    }
  }, [placeComponent, moveComponent])

  // Zoom/pan
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const isPanning = useRef(false)
  const panStart = useRef({ x: 0, y: 0 })

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    setZoom(z => Math.min(3, Math.max(0.4, z - e.deltaY * 0.001)))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      isPanning.current = true
      panStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }
      e.preventDefault()
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning.current) {
      setPan({ x: e.clientX - panStart.current.x, y: e.clientY - panStart.current.y })
    }
  }

  const handleMouseUp = () => { isPanning.current = false }

  const boardW = width + BOARD_BG_PADDING * 2
  const boardH = height + BOARD_BG_PADDING * 2

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div
        className="flex-1 overflow-hidden relative"
        style={{ background: '#0a0f0a', cursor: isPanning.current ? 'grabbing' : undefined }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onClick={() => selectComponent(null)}
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
            transition: isPanning.current ? 'none' : undefined,
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg
            width={boardW}
            height={boardH}
            viewBox={`-${BOARD_BG_PADDING} -${BOARD_BG_PADDING} ${boardW} ${boardH}`}
            style={{ overflow: 'visible' }}
          >
            {/* Board background */}
            <rect x={-BOARD_BG_PADDING} y={-BOARD_BG_PADDING}
              width={boardW} height={boardH}
              rx={8} fill="#162416" stroke="#1e3a1e" strokeWidth={2} />

            {/* Center separator groove */}
            <line
              x1={30} y1={height / 2 - 2}
              x2={width - 10} y2={height / 2 - 2}
              stroke="#0a140a" strokeWidth={6} />

            <BoardLabels />
            <PowerRail type="top-pos" />
            <PowerRail type="top-neg" />
            <MainGrid />
            <PowerRail type="bot-pos" />
            <PowerRail type="bot-neg" />
            <WireLayer />
            <ComponentOverlay />
            <WireTool />
          </svg>
        </div>

        {/* Zoom indicator */}
        <div className="absolute bottom-3 right-3 text-xs font-mono text-green-700 bg-black/50 px-2 py-1 rounded">
          {Math.round(zoom * 100)}%
        </div>

        {/* Pan hint */}
        <div className="absolute bottom-3 left-3 text-xs text-green-900">
          Alt+drag para mover · Rueda para zoom
        </div>
      </div>
    </DndContext>
  )
}
