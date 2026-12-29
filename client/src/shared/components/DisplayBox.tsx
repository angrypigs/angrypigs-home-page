import type { ReactNode } from 'react'

type DisplayBoxProps = {
    title: ReactNode
    description?: string
    children?: ReactNode
}

export function DisplayBox({ title, description, children }: DisplayBoxProps) {
    return (
        <article className="flex h-full min-w-0 flex-col gap-4 rounded-lg border border-line bg-surface p-5 wrap-break-word transition-transform duration-200 ease-out hover:-translate-y-1 hover:scale-105">
            <div>
                <h2 className="text-lg font-bold select-none">{title}</h2>
                {description && (
                    <p className="mt-1 text-sm leading-relaxed text-copy-muted select-none">
                        {description}
                    </p>
                )}
            </div>

            {children && <div className="mt-auto">{children}</div>}
        </article>
    )
}
