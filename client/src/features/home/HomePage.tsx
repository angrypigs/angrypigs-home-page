import { LinkCard } from '@/shared/components/LinkCard'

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
]

const pClass = 'mt-3 max-w-sm leading-relaxed text-copy-muted'

export function HomePage() {
    return (
        <div>
            <header className="flex flex-col items-start gap-6 sm:flex-row sm:justify-between">
                <div>
                    <h1 className="mb-6 text-2xl font-bold sm:text-3xl">
                        angrypigs.
                    </h1>
                    <p className={pClass}>
                        I'm a fourth-year computer science student, and I've
                        been producing music for about two and a half years.
                    </p>
                    <p className={pClass}>
                        I mainly build small puzzle games. I'm also interested
                        in using AI to generate data for emotion research as
                        part of my professional work.
                    </p>
                    <p className={pClass}>
                        My music blends electronic music, phonk, metal,
                        angelcore, wave, and whatever else catches my ear. I
                        work almost entirely with free software and tools like
                        LMMS, Vital, and Surge XT.
                    </p>
                </div>

                <img
                    src="/profile.png"
                    alt="Angry Pigs avatar"
                    width={1080}
                    height={1080}
                    className="h-auto w-40 shrink-0 rounded-full sm:w-56 lg:w-64"
                />
            </header>

            <section aria-labelledby="links-heading" className="mt-9 max-w-2xl">
                <h2 id="links-heading" className="mb-6 text-2xl font-bold">
                    Links
                </h2>

                <ul className="grid gap-4 sm:grid-cols-3">
                    {links.map((link) => (
                        <LinkCard key={link.href} {...link} />
                    ))}
                </ul>
            </section>
        </div>
    )
}
