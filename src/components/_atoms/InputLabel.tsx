import React, { HTMLProps } from 'react'
import { FormError } from './FormError'

export type HtmlLabelProps = HTMLProps<HTMLLabelElement> & {
    error?: string | undefined
    optional?: boolean
}

export const InputLabel = React.forwardRef<HTMLLabelElement, HtmlLabelProps>(
    ({ children, title, optional, error, className }, ref) => (
        <label ref={ref} className={`text-base block select-none ${className}`}>
            <div className="flex items-baseline justify-between">
                <div className="mb-1 font-semibold capitalize">{title}</div>
                <div className="text-xs text-gray-600 ">
                    {optional ? '(optional)' : null}
                </div>
            </div>
            {children}
            <FormError error={error} />
        </label>
    ),
)

InputLabel.displayName = 'HtmlLabel'
