import { NavLink, Outlet } from 'react-router'
import { ShaderBackground } from './ShaderBackground'

const navigation = [
    { label: 'Home', to: '/', end: true },
    { label: 'Music', to: '/music', end: true },
    { label: 'Games', to: '/games', end: false },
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

            <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-4 sm:px-7">
                <header className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b border-line py-4">
                    <nav aria-label="Main navigation">
                        <ul className="flex gap-5 text-sm">
                            {navigation.map((item) => (
                                <li key={item.to}>
                                    <NavLink
                                        to={item.to}
                                        end={item.end}
                                        className={({ isActive }) =>
                                            isActive
                                                ? 'text-copy underline underline-offset-4'
                                                : 'text-accent hover:underline'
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
