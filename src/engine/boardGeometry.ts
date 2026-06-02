import type { BoardLayout, HolePosition } from '../types'

const COLS = 30
const HOLE_SPACING = 22
const HOLE_R = 4.5
const RAIL_HOLES = 25

const RAIL_TOP_Y = 14
const MAIN_TOP_Y = 70
const GAP_Y = 20
const BOARD_LEFT = 40

export const BOARD_HOLE_SPACING = HOLE_SPACING
export const BOARD_HOLE_R = HOLE_R

const ROWS_TOP = ['a', 'b', 'c', 'd', 'e']
const ROWS_BOT = ['f', 'g', 'h', 'i', 'j']

function railX(col: number) {
  return BOARD_LEFT + (col - 1) * HOLE_SPACING
}

function mainX(col: number) {
  return BOARD_LEFT + (col - 1) * HOLE_SPACING
}

function mainY(rowIndex: number) {
  return rowIndex * HOLE_SPACING
}

export function buildBoardLayout(): BoardLayout {
  const holes = new Map<string, HolePosition>()
  const busGroups = new Map<string, string[]>()

  // ── Power rails ────────────────────────────────────────────────────────────
  const railTypes = [
    { id: 'top-pos', y: RAIL_TOP_Y,           railType: 'top-pos' as const },
    { id: 'top-neg', y: RAIL_TOP_Y + HOLE_SPACING, railType: 'top-neg' as const },
    { id: 'bot-pos', y: MAIN_TOP_Y + 5 * HOLE_SPACING + GAP_Y + 5 * HOLE_SPACING + HOLE_SPACING, railType: 'bot-pos' as const },
    { id: 'bot-neg', y: MAIN_TOP_Y + 5 * HOLE_SPACING + GAP_Y + 5 * HOLE_SPACING + HOLE_SPACING * 2, railType: 'bot-neg' as const },
  ]

  for (const rail of railTypes) {
    const group: string[] = []
    for (let c = 1; c <= RAIL_HOLES; c++) {
      const id = `${rail.id}_${c}`
      holes.set(id, {
        id,
        x: railX(c),
        y: rail.y,
        row: rail.id,
        col: c,
        busGroupId: rail.id,
        isRail: true,
        railType: rail.railType,
      })
      group.push(id)
    }
    busGroups.set(rail.id, group)
  }

  // ── Main grid ──────────────────────────────────────────────────────────────
  for (let c = 1; c <= COLS; c++) {
    const topGroup: string[] = []
    const botGroup: string[] = []

    for (let r = 0; r < ROWS_TOP.length; r++) {
      const row = ROWS_TOP[r]
      const id = `${row}${c}`
      const y = MAIN_TOP_Y + r * HOLE_SPACING
      holes.set(id, {
        id,
        x: mainX(c),
        y,
        row,
        col: c,
        busGroupId: `top_${c}`,
        isRail: false,
      })
      topGroup.push(id)
    }
    busGroups.set(`top_${c}`, topGroup)

    for (let r = 0; r < ROWS_BOT.length; r++) {
      const row = ROWS_BOT[r]
      const id = `${row}${c}`
      const y = MAIN_TOP_Y + 5 * HOLE_SPACING + GAP_Y + r * HOLE_SPACING
      holes.set(id, {
        id,
        x: mainX(c),
        y,
        row,
        col: c,
        busGroupId: `bot_${c}`,
        isRail: false,
      })
      botGroup.push(id)
    }
    busGroups.set(`bot_${c}`, botGroup)
  }

  return { holes, busGroups }
}

export function getBoardSVGSize() {
  const width = BOARD_LEFT * 2 + (COLS - 1) * HOLE_SPACING + 10
  const height = MAIN_TOP_Y + 5 * HOLE_SPACING + GAP_Y + 5 * HOLE_SPACING + HOLE_SPACING * 3 + 20
  return { width, height }
}
