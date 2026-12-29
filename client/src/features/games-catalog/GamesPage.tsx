import { PageHeading } from '@/shared/components/PageHeading'
import { GameCard } from './components/GameCard'
import { games } from './games'

export function GamesPage() {
    return (
        <div className="flex max-w-2xl flex-col gap-6">
            <PageHeading description="Small logic games and interactive experiments.">
                Games
            </PageHeading>

            <section
                aria-label="Available games"
                className="divide-y divide-line border-y border-line"
            >
                {games.map((game) => (
                    <GameCard key={game.slug} game={game} />
                ))}
            </section>
        </div>
    )
}
