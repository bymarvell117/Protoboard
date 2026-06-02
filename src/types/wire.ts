export type WireColor = 'red' | 'black' | 'yellow' | 'green' | 'blue' | 'white' | 'orange'

export interface Wire {
  id: string
  fromHole: string
  toHole: string
  color: WireColor
}
