import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Vial } from './components/Vial'
import { createRandomBoard } from './createRandomBoard'
import { vialCapacity, type Board } from './types'
import { liquidColors } from './utils/liquidColors'

const vialSize = { width: 72, height: 210 }
const undoLimit = 5
const saveKey = 'angrypigs-water-sort'
const buttonClass =
    'border border-line-strong bg-surface px-3 py-1.5 text-sm enabled:hover:bg-surface-hover disabled:opacity-50'

type Game = {
    start: Board
    board: Board
    history: Board[]
    undosLeft: number
}

function startGame(board = createRandomBoard()): Game {
    return { start: board, board, history: [], undosLeft: undoLimit }
}

function isBoard(value: unknown): value is Board {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false
    const fills = Object.values(value)
    return (
        fills.length >= 6 &&
        fills.length <= 12 &&
        fills.every(
            (fill) =>
                Array.isArray(fill) &&
                fill.length <= vialCapacity &&
                fill.every(
                    (color) => typeof color === 'string' && Object.hasOwn(liquidColors, color),
                ),
        )
    )
}

function loadGame(): Game {
    try {
        const saved = JSON.parse(localStorage.getItem(saveKey) ?? 'null') as Partial<Game> | null
        if (
            saved &&
            isBoard(saved.start) &&
            isBoard(saved.board) &&
            Array.isArray(saved.history) &&
            saved.history.every(isBoard) &&
            typeof saved.undosLeft === 'number' &&
            saved.undosLeft >= 0 &&
            saved.undosLeft <= undoLimit
        ) {
            return {
                start: saved.start,
                board: saved.board,
                history: saved.history,
                undosLeft: saved.undosLeft,
            }
        }
    } catch {
        // Brak odczytu lub uszkodzony zapis oznacza rozpoczęcie nowej gry.
    }

    return startGame()
}

function layoutVialRows(board: Board, maxColumns: number) {
    const vials = Object.entries(board)
    if (vials.length === 0) return []

    const rowCount = Math.ceil(vials.length / maxColumns)
    const smallRowSize = Math.floor(vials.length / rowCount)
    const largerRows = vials.length % rowCount
    let start = 0

    return Array.from({ length: rowCount }, (_, index) => {
        const end = start + smallRowSize + (index < largerRows ? 1 : 0)
        const row = vials.slice(start, end)
        start = end
        return row
    })
}

export function WaterSortPage() {
    const [game, setGame] = useState(loadGame)
    const { board, history, undosLeft } = game
    const [currentVial, setCurrentVial] = useState<string | null>(null)
    const boardRef = useRef<HTMLDivElement>(null)
    const [maxColumns, setMaxColumns] = useState(3)
    const vialRows = layoutVialRows(board, maxColumns)

    const won = Object.values(board).every(
        (fill) =>
            fill.length === 0 ||
            (fill.length === vialCapacity && fill.every((color) => color === fill[0])),
    )

    useLayoutEffect(() => {
        const element = boardRef.current
        if (!element) return

        function updateColumns(width: number) {
            setMaxColumns(width >= 560 ? 6 : width >= 360 ? 4 : 3)
        }

        const { paddingLeft, paddingRight } = window.getComputedStyle(element)
        updateColumns(element.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight))

        const observer = new ResizeObserver(([entry]) => {
            updateColumns(entry.contentRect.width)
        })
        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        try {
            localStorage.setItem(saveKey, JSON.stringify(game))
        } catch {
            // Rozgrywka może trwać w pamięci, gdy zapis w przeglądarce jest niedostępny.
        }
    }, [game])

    function makeMove(idSource: string, idDest: string) {
        const source = board[idSource]
        const target = board[idDest]
        const topColor = source.at(-1)
        const freeSpace = vialCapacity - target.length
        if (
            idSource === idDest ||
            topColor === undefined ||
            freeSpace <= 0 ||
            (target.length > 0 && target.at(-1) !== topColor)
        )
            return

        let counter = 0
        while (counter < freeSpace && source.at(-1 - counter) === topColor) {
            counter++
        }

        setGame({
            ...game,
            board: {
                ...board,
                [idSource]: source.slice(0, -counter),
                [idDest]: [...target, ...source.slice(-counter)],
            },
            history: [...history, board].slice(-undoLimit),
        })
    }

    function handleVialClick(id: string) {
        if (won) return
        if (currentVial) {
            makeMove(currentVial, id)
            setCurrentVial(null)
        } else if (board[id].length > 0) {
            setCurrentVial(id)
        }
    }

    function undoMove() {
        const previousBoard = history.at(-1)
        if (!previousBoard || undosLeft === 0) return
        setGame({
            ...game,
            board: previousBoard,
            history: history.slice(0, -1),
            undosLeft: undosLeft - 1,
        })
        setCurrentVial(null)
    }

    function restartGame() {
        setGame(startGame(game.start))
        setCurrentVial(null)
    }

    function nextGame() {
        setGame(startGame())
        setCurrentVial(null)
    }

    return (
        <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-bold sm:text-3xl">Water Sort Puzzle</h1>
            <div
                ref={boardRef}
                aria-label="Water sort board"
                className="border border-line bg-surface p-3 select-none"
                role="group"
            >
                {vialRows.map((row) => (
                    <div key={row[0][0]} className="flex justify-center">
                        {row.map(([id, fill]) => (
                            <div
                                key={id}
                                className="flex min-w-0 shrink-0 justify-center p-1"
                                style={{ width: `${100 / maxColumns}%` }}
                            >
                                <Vial
                                    id={id}
                                    fill={fill}
                                    {...vialSize}
                                    selected={currentVial === id}
                                    onClick={handleVialClick}
                                />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
            <div className="flex flex-wrap gap-2">
                <button
                    type="button"
                    className={buttonClass}
                    disabled={undosLeft === 0 || history.length === 0}
                    onClick={undoMove}
                >
                    Undo ({undosLeft})
                </button>
                <button type="button" className={buttonClass} onClick={restartGame}>
                    Restart
                </button>
                <button type="button" className={buttonClass} onClick={nextGame}>
                    {won ? 'Next game' : 'New puzzle'}
                </button>
            </div>
            {won && <p role="status">Puzzle solved!</p>}
        </div>
    )
}
