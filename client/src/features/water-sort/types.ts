import type { LiquidColor } from './utils/liquidColors'

export const vialCapacity = 4

export type Board = Record<string, readonly LiquidColor[]>

export type VialData = {
    id: string
    fill: readonly LiquidColor[]
}
