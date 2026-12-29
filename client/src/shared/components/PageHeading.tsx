import type { ReactNode } from 'react'

type PageHeadingProps = {
    children: ReactNode
    description: string
    eyebrow?: string
}

export function PageHeading({ children, description, eyebrow }: PageHeadingProps) {
    return (
        <header>
            {eyebrow && <p className="mb-1 text-sm text-copy-muted">{eyebrow}</p>}
            <h1 className="text-2xl font-bold sm:text-3xl">{children}</h1>
            <p className="mt-2 max-w-xl leading-relaxed text-copy-muted">{description}</p>
        </header>
    )
}
