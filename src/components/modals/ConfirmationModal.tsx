import React, { RefObject } from 'react'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { X, TriangleAlert } from 'lucide-react';
import { GradientButton } from '../_atoms/GradientButton';
import Loader from '../_atoms/Loader';

type Props = {
    open: boolean
    setOpen: (open: boolean) => void
    formRef: RefObject<HTMLFormElement>
    isPending: boolean
    handleReset: () => void
}

const ConfirmationModal = ({ open, isPending, handleReset, setOpen, formRef }: Props) => {
    return (
        <AlertDialog open={open} onOpenChange={setOpen} >
            <AlertDialogContent
                className='bg-white gap-0 flex flex-col items-center rounded-[8px]'>
                <div className="flex justify-end w-full items-center">
                    <AlertDialogCancel
                        onClick={() => setOpen(false)}
                    >
                        <X />
                    </AlertDialogCancel>
                </div>
                <AlertDialogHeader className='w-full flex items-center'>
                    <VisuallyHidden.Root>
                        <AlertDialogTitle>Verify changes</AlertDialogTitle>
                    </VisuallyHidden.Root>
                    <TriangleAlert className='size-[60px]' />
                </AlertDialogHeader>
                <AlertDialogDescription
                    className='mt-[22px] mb-[42px] text-base tracking-[0.15px] font-semibold'
                >
                    Are you sure of your changes?
                </AlertDialogDescription>
                <AlertDialogFooter className='flex justify-center items-center gap-[39px]'>
                    <AlertDialogCancel
                        className='text-[#131313] rounded-[8px] border py-3 px-6 text-base font-supreme tracking-[0.5px]'
                        onClick={handleReset}>Discard Changes</AlertDialogCancel>

                    <GradientButton
                        onClick={() => {
                            if (formRef.current) {
                                formRef.current.requestSubmit();
                            }
                        }} className='font-supreme text-center flex items-center justify-center py-3 px-6 w-[181px]'
                    >
                        {isPending ? <Loader /> : "Save Changes"}
                    </GradientButton>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>)
}

export default ConfirmationModal