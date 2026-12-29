import { useId } from 'react'
import { vialCapacity, type VialData } from '../types'
import { liquidColors } from '../utils/liquidColors'

const vialInset = 7

type VialProps = VialData & {
    width: number
    height: number
    onClick: (id: string) => void
    selected: boolean
}

function createVialPath(width: number, height: number, closed = false) {
    const left = -width / 2 + 5
    const right = width / 2 - 5
    const bottom = height - 5
    const radius = width / 2
    return [
        'M ' + left + ' 0',
        'V ' + (bottom - radius),
        'Q ' + left + ' ' + bottom + ' 0 ' + bottom,
        'Q ' + right + ' ' + bottom + ' ' + right + ' ' + (bottom - radius),
        'V 0',
        closed ? 'H ' + left + ' Z' : '',
    ].join(' ')
}

export function Vial({
    id,
    width,
    height,
    fill,
    onClick,
    selected,
}: VialProps) {
    const clipId = 'vial-' + useId().replaceAll(':', '')
    const layerHeight = (height - vialInset * 2) / vialCapacity

    return (
        <svg
            className="h-auto w-full max-w-24"
            viewBox={`${-width / 2 - 12} -24 ${width + 24} ${height + 36}`}
        >
            <g
                transform={selected ? 'translate(0 -25)' : undefined}
                onClick={() => onClick(id)}
            >
                <defs>
                    <clipPath id={clipId}>
                        <path d={createVialPath(width, height, true)} />
                    </clipPath>
                </defs>
                <g clipPath={`url(#${clipId})`}>
                    {fill.map((color, index) => (
                        <rect
                            key={index}
                            fill={liquidColors[color]}
                            height={layerHeight}
                            width={width - vialInset * 2}
                            x={-width / 2 + vialInset}
                            y={
                                height -
                                vialInset -
                                (index + 1) * layerHeight +
                                index
                            }
                        />
                    ))}
                </g>
                <path
                    d={createVialPath(width, height)}
                    fill="rgb(255 255 255 / 0.025)"
                    stroke={'currentColor'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="5"
                />
            </g>
        </svg>
    )
}
