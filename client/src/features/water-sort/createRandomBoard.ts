import { vialCapacity, type Board } from './types'
import { liquidColors, type LiquidColor } from './utils/liquidColors'

function randomInt(min: number, max: number) {
    return min + Math.floor(Math.random() * (max - min + 1))
}

function shuffled<T>(items: T[]) {
    const result = [...items]
    for (let index = result.length - 1; index > 0; index--) {
        const other = randomInt(0, index)
        const item = result[index]
        result[index] = result[other]
        result[other] = item
    }
    return result
}

function moveLayers(board: Board, from: string, to: string, units: number) {
    const source = board[from]
    board[from] = source.slice(0, -units)
    board[to] = [...board[to], ...source.slice(-units)]
}

function swapLayersInCycle(board: Board, ids: string[], emptyVial: string, units: number) {
    moveLayers(board, ids[0], emptyVial, units)
    for (let index = 1; index < ids.length; index++) {
        moveLayers(board, ids[index], ids[index - 1], units)
    }
    moveLayers(board, emptyVial, ids[ids.length - 1], units)
}

export function createRandomBoard(): Board {
    const vialCount = randomInt(7, 12)
    const colorCount = vialCount - 2
    const colors = shuffled(Object.keys(liquidColors) as LiquidColor[]).slice(0, colorCount)
    const ids = Array.from({ length: vialCount }, (_, index) => `vial-${index + 1}`)
    const board: Board = Object.fromEntries(
        ids.map((id, index) => [
            id,
            index < colorCount ? Array(vialCapacity).fill(colors[index]) : [],
        ]),
    )
    const filledIds = ids.slice(0, colorCount)
    const emptyIds = ids.slice(colorCount)

    for (let units = vialCapacity - 1; units > 0; units--) {
        const size =
            units === vialCapacity - 1
                ? colorCount
                : randomInt(Math.ceil(colorCount * 0.7), colorCount)
        const cycle = shuffled(filledIds).slice(0, size)
        swapLayersInCycle(board, cycle, emptyIds[randomInt(0, emptyIds.length - 1)], units)
    }

    return board
}
