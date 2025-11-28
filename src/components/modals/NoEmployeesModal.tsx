import { AppRoutes } from '@/utils/enums/routes-enums'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { Info } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog'

type Props = {
    title: string;
    description: string
    open: boolean
    setOpen: (open: boolean) => void;
}

const NoEMployees = ({ title, description, open, setOpen }: Props) => {
    const router = useRouter()
    return (
        <AlertDialog open={open} onOpenChange={setOpen} >
            <AlertDialogContent
                className='bg-white gap-0 flex flex-col items-center'>
                <AlertDialogHeader className='w-full flex items-center'>
                    <VisuallyHidden>
                        <AlertDialogTitle>{title}</AlertDialogTitle>
                    </VisuallyHidden>
                    <div className='size-[50px] flex justify-center items-center rounded-full border-2 border-[#141B34]'>
                        <Info className='' />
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
                            router.push(AppRoutes.DEPARTMENT)
                            setOpen(false)
                        }}>Go to Departments Page</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>)
}

export default NoEMployees