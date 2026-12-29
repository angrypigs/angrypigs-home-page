import type { ComponentPropsWithoutRef } from 'react'

export function SmallButton({
    className = '',
    type = 'button',
    ...props
}: ComponentPropsWithoutRef<'button'>) {
    return (
        <button
            {...props}
            type={type}
            className={`inline-flex min-h-9 items-center justify-center rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-semibold text-copy transition-colors enabled:cursor-pointer enabled:hover:bg-surface-hover enabled:hover:text-accent disabled:opacity-50 ${className}`}
        />
    )
}
