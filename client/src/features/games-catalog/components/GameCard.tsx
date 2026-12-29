import { ButtonLink } from '@/shared/components/ButtonLink'
import type { Game } from '../games'

type GameCardProps = {
    game: Game
}

export function GameCard({ game }: GameCardProps) {
    return (
        <article className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
                <h2 className="font-bold">{game.title}</h2>
                <p className="mt-1 text-sm text-copy-muted">{game.description}</p>
            </div>
            <ButtonLink to={`/games/${game.slug}`}>Play game</ButtonLink>
        </article>
    )
}
