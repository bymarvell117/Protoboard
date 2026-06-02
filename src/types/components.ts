export type ComponentType =
  | 'resistor'
  | 'led'
  | 'capacitor'
  | 'transistor-npn'
  | 'transistor-pnp'
  | 'diode'
  | 'voltage-source'
  | 'wire-bridge'

export type ComponentOrientation = 0 | 90 | 180 | 270

export interface PinOffset {
  label: string
  rowDelta: number
  colDelta: number
}

export interface MaxRatings {
  maxVolts: number
  maxAmps: number
  maxWatts: number
}

export interface ResistorModel { kind: 'resistor'; resistance: number }
export interface LEDModel { kind: 'led'; forwardVoltage: number; maxForwardCurrent: number; ledColor: string }
export interface CapacitorModel { kind: 'capacitor'; capacitance: number; maxVoltage: number; polarized: boolean }
export interface TransistorModel { kind: 'transistor'; polarity: 'npn' | 'pnp'; hFE: number; maxIc: number; maxVce: number; vbe: number }
export interface SourceModel { kind: 'voltage-source'; voltage: number; maxCurrent: number }
export interface DiodeModel { kind: 'diode'; forwardVoltage: number; maxForwardCurrent: number }
export interface WireBridgeModel { kind: 'wire-bridge' }

export type ComponentModel =
  | ResistorModel | LEDModel | CapacitorModel
  | TransistorModel | SourceModel | DiodeModel | WireBridgeModel

export interface ComponentSpec {
  type: ComponentType
  label: string
  description: string
  pinCount: number
  pinOffsets: PinOffset[]
  model: ComponentModel
  maxRatings: MaxRatings
  defaultValue: number
  bodyColor: string
  colSpan: number
}

export interface ComponentInstance {
  id: string
  type: ComponentType
  anchorHole: string
  orientation: ComponentOrientation
  value: number
  label: string
  faulted: boolean
  occupiedHoles: string[]
  pinHoles: string[]
}
