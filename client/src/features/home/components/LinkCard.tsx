import { Link } from 'react-router'

type LinkCardProps = {
    description: string
    href: string
    title: string
    external?: boolean
}

const linkClassName = 'w-fit text-accent underline underline-offset-2'

export function LinkCard({ description, external = false, href, title }: LinkCardProps) {
    return (
        <li className="grid gap-1 py-2.5 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-4">
            {external ? (
                <a href={href} className={linkClassName}>
                    {title}
                </a>
            ) : (
                <Link to={href} className={linkClassName}>
                    {title}
                </Link>
            )}
            <p className="text-sm text-copy-muted">{description}</p>
        </li>
    )
}
