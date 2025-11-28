"use client"
import Providers from '@/app/providers'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFnsV3'
import { enGB } from 'date-fns/locale'
import React from 'react'
import { Toaster } from "sonner"
import { TooltipProvider } from '../ui/tooltip'

type Props = {}

const AppLayoutTemplate = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <Providers>
            <TooltipProvider>
                <Toaster richColors expand={true} />
                <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
                    {children}
                </LocalizationProvider>
            </TooltipProvider>
        </Providers>
    )
}

export default AppLayoutTemplate