import { useMutationRequest } from '@/hooks/useMutateData';
import { ApiEndpoints } from '@/utils/enums/endpoints-enums';
import { QueryKeys } from '@/utils/enums/query-keys-enums';
import { AppRoutes } from '@/utils/enums/routes-enums';
import { useQueryClient } from '@tanstack/react-query';
import { MoreVertical, TriangleAlert, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import Loader from '../_atoms/Loader';
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { Button } from '../ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import Link from 'next/link';

type Props = {
    id: string
    dept: string
}


const DeleteDepartmentOptions = ({ id, dept }: Props) => {
    const query = useQueryClient()
    const deleteDepartment = useMutationRequest({
        method: 'delete',
        endpoint: `${ApiEndpoints.DEPARTMENTS}/${id}`,
        onSuccess: (response) => {
            setOpenAlert(false)
            query.invalidateQueries({
                queryKey: [QueryKeys.DEPARTMENTS],
                type: "all",
            });
            toast.success(`${dept} Deleted Succesfully`, {
            });
        },
    });

    function onSubmit() {
        deleteDepartment.mutate({});
    }

    const [open, setOpen] = useState(false)
    const [openAlert, setOpenAlert] = useState(false)

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-full p-0">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-white p-2 flex flex-col gap-2">
                    <DropdownMenuItem asChild className="w-full py-2 px-4 hover:bg-gray-200">
                        <Link
                            className="w-full h-full"
                            href={`${AppRoutes.DEPARTMENT}/${id}`}>
                            View
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="w-full py-2 px-4 hover:bg-gray-200">
                        <Link
                            className="w-full h-full"
                            href={`${AppRoutes.DEPARTMENT}/${id}`}>
                            Edit
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => setOpenAlert(true)}
                        className="w-full py-2 px-4 hover:bg-gray-200">
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <AlertDialog open={openAlert} onOpenChange={setOpenAlert} >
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
                        {/* <VisuallyHidden.Root> */}
                        <AlertDialogTitle className='text-destructive'>Delete Department?</AlertDialogTitle>
                        {/* </VisuallyHidden.Root> */}
                        <TriangleAlert className='size-[60px] text-destructive' />
                    </AlertDialogHeader>
                    <AlertDialogDescription
                        className='mt-[22px] mb-[42px] text-foreground text-base tracking-[0.15px] font-semibold'
                    >
                        This action is irreversible
                    </AlertDialogDescription>
                    <AlertDialogFooter className='flex justify-center items-center gap-[39px]'>
                        <AlertDialogCancel
                            className='text-[#131313] rounded-[8px] border py-3 px-6 text-base font-supreme tracking-[0.5px]'
                        >
                            Cancel
                        </AlertDialogCancel>

                        <Button
                            variant={'destructive'}
                            onClick={onSubmit}
                            className='font-supreme text-center flex items-center justify-center py-3 px-6 w-[181px]'
                        >
                            {deleteDepartment.isPending ? <Loader /> : "Delete Department"}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}

export default DeleteDepartmentOptions


