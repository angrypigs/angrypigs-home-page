import { GameCard } from './components/GameCard'
import { games } from './games'

export function GamesPage() {
    return (
        <div className="flex max-w-2xl flex-col gap-6">
            <h1 className="text-2xl font-bold sm:text-3xl">games.</h1>

            <ul
                aria-label="Available games"
                className="grid gap-4 sm:grid-cols-3"
            >
                {games.map((game) => (
                    <GameCard key={game.slug} game={game} />
                ))}
            </ul>
        </div>
    )
}
