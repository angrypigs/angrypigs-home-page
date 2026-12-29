import type { ReactNode } from 'react'
import { Link } from 'react-router'

type ButtonLinkProps = {
    children: ReactNode
    to: string
}

export function ButtonLink({ children, to }: ButtonLinkProps) {
    return (
        <Link
            to={to}
            className="inline-flex border border-line-strong bg-surface px-3 py-1.5 text-sm hover:bg-surface-hover"
        >
            {children}
        </Link>
    )
}
