import type { ReactNode } from 'react'

type ListRowProps = {
    title: string
    description?: string
    children?: ReactNode
    href?: string
    onClick?: () => void
}

const rowClassName =
    'relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-3 py-4 transition-colors focus-within:bg-surface hover:bg-surface'

export function ListRow({
    title,
    description,
    children,
    href,
    onClick,
}: ListRowProps) {
    const content = (
        <>
            <div className="min-w-0 grow basis-44 whitespace-normal">
                <h2 className="font-bold">
                    {!href && onClick ? (
                        <button
                            type="button"
                            className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent"
                            onClick={onClick}
                        >
                            {title}
                        </button>
                    ) : (
                        title
                    )}
                </h2>
                {description && (
                    <p className="mt-1 text-sm text-copy-muted">
                        {description}
                    </p>
                )}
            </div>

            {children && (
                <div className="relative flex max-w-full flex-wrap items-center gap-2 sm:max-w-[50%]">
                    {children}
                </div>
            )}
        </>
    )

    if (href) {
        return (
            <a href={href} className={rowClassName}>
                {content}
            </a>
        )
    }

    return <article className={rowClassName}>{content}</article>
}
