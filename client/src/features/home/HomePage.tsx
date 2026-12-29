import { LinkCard } from './components/LinkCard'

const links = [
    {
        title: 'YouTube',
        description: 'My music and releases.',
        href: 'https://www.youtube.com/@angrypigs_71830',
        external: true,
    },
    {
        title: 'GitHub',
        description: 'My projects and repositories.',
        href: 'https://github.com/angrypigs',
        external: true,
    },
    {
        title: 'Games',
        description: 'Logic games and experiments.',
        href: '/games',
    },
]

export function HomePage() {
    return (
        <div className="max-w-2xl">
            <header className="flex items-start gap-4 sm:gap-5">
                <img
                    src="/profile.png"
                    alt="Angry Pigs avatar"
                    width={80}
                    height={80}
                    className="size-16 shrink-0 border border-line object-cover sm:size-20"
                />

                <div>
                    <h1 className="text-2xl font-bold sm:text-3xl">angrypigs</h1>
                    <p className="mt-1 max-w-md leading-relaxed text-copy-muted">
                        Computer science, music, games and various things I make on the internet.
                    </p>
                </div>
            </header>

            <section aria-labelledby="links-heading" className="mt-9">
                <h2 id="links-heading" className="mb-2 text-lg font-bold">
                    Links
                </h2>

                <ul className="divide-y divide-line border-y border-line">
                    {links.map((link) => (
                        <LinkCard key={link.href} {...link} />
                    ))}
                </ul>
            </section>
        </div>
    )
}
