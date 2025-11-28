import React, { useState } from 'react'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { Check } from 'lucide-react'

type Props = {
    title: string;
    description: string
    open: boolean
    setOpen: (open: boolean) => void;
}

const DepartmentSuccessModal = ({ title, description, open, setOpen }: Props) => {

    return (
        <AlertDialog open={open} onOpenChange={setOpen} >
            <AlertDialogContent
                className='bg-white gap-0 flex flex-col items-center'>
                <AlertDialogHeader className='w-full flex items-center'>
                    <VisuallyHidden>
                        <AlertDialogTitle>{title}</AlertDialogTitle>
                    </VisuallyHidden>
                    <div className='size-[50px] flex justify-center items-center rounded-full border-2 border-[#141B34]'>
                        <Check className='' />
                    </div>
                </AlertDialogHeader>
                <AlertDialogDescription
                    className='mt-[22px] mb-[42px] text-base tracking-[0.15px] font-semibold'
                >
                    &ldquo;{description}&ldquo;
                </AlertDialogDescription>
                <AlertDialogFooter>
                    <AlertDialogCancel
                        className='text-white rounded-[8px] bg-custom-gradient w-[80px] py-3 px-6 text-base font-supreme tracking-[0.5px]'
                        onClick={() => {
                            setOpen(false)
                        }}>OK</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>)
}

export default DepartmentSuccessModal