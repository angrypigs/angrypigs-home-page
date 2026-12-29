import { NavLink, Outlet } from 'react-router'
import { ShaderBackground } from './ShaderBackground'

const navigation = [
    { label: 'home.', to: '/', end: true },
    { label: 'music.', to: '/music', end: true },
    { label: 'games.', to: '/games', end: false },
]

export function SiteLayout() {
    return (
        <div className="isolate min-h-dvh text-copy">
            <ShaderBackground />
            <a
                href="#main-content"
                className="sr-only border border-line-strong bg-surface px-3 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
            >
                Skip to content
            </a>

            <div className="mx-auto flex min-h-dvh max-w-4xl flex-col px-4 sm:px-7">
                <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
                    <p>angrypigs.net</p>
                    <nav aria-label="Main navigation">
                        <ul className="flex gap-5 text-sm">
                            {navigation.map((item) => (
                                <li key={item.to}>
                                    <NavLink
                                        to={item.to}
                                        end={item.end}
                                        className={({ isActive }) =>
                                            `text-base font-bold ${
                                                isActive
                                                    ? 'text-copy'
                                                    : 'text-accent'
                                            }`
                                        }
                                    >
                                        {item.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </header>

                <main id="main-content" className="flex-1 py-8 sm:py-10">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
