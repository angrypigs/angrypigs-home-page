import { Link } from 'react-router'
import { DisplayBox } from './DisplayBox'

type LinkCardProps = {
    description: string
    href: string
    title: string
    external?: boolean
}

const linkClassName = 'block h-full rounded-lg text-accent'

export function LinkCard({
    description,
    external = false,
    href,
    title,
}: LinkCardProps) {
    const box = <DisplayBox title={title} description={description} />

    return (
        <li className="min-w-0">
            {external ? (
                <a href={href} className={linkClassName}>
                    {box}
                </a>
            ) : (
                <Link to={href} className={linkClassName}>
                    {box}
                </Link>
            )}
        </li>
    )
}
