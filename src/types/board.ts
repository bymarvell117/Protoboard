export type HoleId = string

export interface HolePosition {
  id: HoleId
  x: number
  y: number
  row: string
  col: number
  busGroupId: string
  isRail: boolean
  railType?: 'top-pos' | 'top-neg' | 'bot-pos' | 'bot-neg'
}

export interface BoardLayout {
  holes: Map<HoleId, HolePosition>
  busGroups: Map<string, HoleId[]>
}

export interface HoleState {
  id: HoleId
  occupied: boolean
  componentId?: string
  pinLabel?: string
  highlighted: boolean
  netId?: string
}
