import { Link } from 'react-router'
import { PageHeading } from '@/shared/components/PageHeading'

export function NotFoundPage() {
    return (
        <div className="flex flex-col items-start gap-4">
            <PageHeading eyebrow="404" description="The page you requested could not be found.">
                Page not found
            </PageHeading>
            <Link to="/" className="text-accent underline underline-offset-2">
                Return home
            </Link>
        </div>
    )
}
