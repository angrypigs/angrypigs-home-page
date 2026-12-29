import { LinkCard } from '@/shared/components/LinkCard'
import type { Game } from '../games'

type GameCardProps = {
    game: Game
}

export function GameCard({ game }: GameCardProps) {
    return (
        <LinkCard
            title={game.title}
            description={game.description}
            href={`/games/${game.slug}`}
        />
    )
}
