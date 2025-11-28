import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { TriangleAlert, X } from 'lucide-react';
import { RefObject } from 'react';
import { GradientButton } from '../_atoms/GradientButton';
import Loader from '../_atoms/Loader';
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { Button } from "../ui/button";

type Props = {
    open: boolean
    setOpen: (open: boolean) => void
    formRef: RefObject<HTMLFormElement>
    isPending: boolean
}

const ScheduleModal = ({ open, isPending, formRef, setOpen }: Props) => {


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
                    <Button
                        disabled={isPending}
                        type="button"
                        className="flex gap-4 items-center justify-center w-[280px] h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-md hover:from-purple-600 hover:to-pink-600 transition duration-300"
                        onClick={() => {
                            if (formRef.current) {
                                formRef.current.requestSubmit();
                            }
                        }}
                    >
                        {isPending ? <Loader /> : "Schedule"}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default ScheduleModal