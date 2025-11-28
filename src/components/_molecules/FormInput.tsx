import { Input } from '@/components/ui/input'
import React, { InputHTMLAttributes } from 'react'

export type HtmlInputProps = InputHTMLAttributes<HTMLInputElement>

export const FormInput = React.forwardRef<HTMLInputElement, HtmlInputProps>(
    ({ className, ...props }, ref) => (
        <Input
            ref={ref}
            className={`block placeholder-gray bg-[#F6F6F6] read-only:text-gray-600  sm:text-sm ${className}`}
            {...props}
        />
    ),
)
FormInput.displayName = 'Input'
