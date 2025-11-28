"use client"
import Heading from '@/components/_atoms/Heading';
import DepartmentOverview from '@/components/_molecules/DepartmentOverview';
import AddEmployeeModal from "@/components/modals/AddEmployeeModal";
import DepartmentModal from '@/components/modals/AddDepartmentModal';
import DepartmentSuccessModal from '@/components/modals/DepartmentSuccessModal';
import { DepartmentOverviewLoader } from '@/components/skeletonLoaders/EmployeeFormLoader';
import { departmentEmployeesColumn } from '@/components/table/columns/departmentEmployeesColums';
import { DataTable } from '@/components/table/data-table';
import { Button } from '@/components/ui/button';
import { DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { useDepartment, useDepartmentEmployeeTable } from '@/services/queries';
import { AppRoutes } from '@/utils/enums/routes-enums';
import { Dialog } from '@radix-ui/react-dialog';
import { Download, Edit3, LucideLink, Plus } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { FaArrowLeftLong } from 'react-icons/fa6';

const DepartmentDetails = () => {
    const [dialogOpen, setDialogOpen] = useState(false)
    const [open, setOpen] = useState(false)
    const [paginate, setPaginate] = useState({
        pageIndex: 0,
        pageSize: 10
    })
    const router = useRouter();
    const params = useParams()
    const id = params?.departmentId

    const { data: department, error } = useDepartment(id as string)
    const dept = department?.data
    const dept_id = department?.data.id
    const { data: res, isError, isSuccess, isFetching } = useDepartmentEmployeeTable({
        page: paginate.pageIndex + 1,
        limit: paginate.pageSize,
        dept_id
    })
    const employees = res?.data.results || []
    const departmentData = useMemo(() => ({
        name: dept?.name || "Department",
        lead_by: (dept?.leader?.first_name && dept?.leader?.first_name) && dept?.leader?.first_name + " " + dept?.leader?.last_name,
        no_of_members: dept?.employee_count || '0',
        created_at: dept?.created_at || "Jan 01 2000",
    }), [dept]);

    return (
        <div className="flex flex-col gap-6 pt-10 h-full">
            <FaArrowLeftLong className="hover:cursor-pointer size-6" onClick={() => router.back()} />
            <div className="block lg:flex items-stretch gap-[26px] h-full">
                {department ? <DepartmentOverview departmentData={departmentData} /> :
                    <DepartmentOverviewLoader />
                }

                <div className="overflow-auto flex flex-col space-y-6 h-full w-full min-h-full mt-6 lg:mt-0">
                    <div className='w-full flex items-center justify-between'>
                        <Heading
                            size="sm"
                            alignment="left"
                            as="h3"
                            className="text-lg font-semibold border-b-black border-b-2"
                        >
                            Employee List
                        </Heading>

                        {/* ADD EMPLOYEE BUTTON */}

                        <DropdownMenu>
                            <DropdownMenuTrigger
                                className="bg-custom-gradient active:scale-[0.9] transition-all scale-100 gap-1 px-3 text-white rounded-[5px] text-sm relative overflow-hidden lg:w-[181px] h-12 flex justify-center items-center"
                            >
                                <Plus /> Add Employee
                            </DropdownMenuTrigger>

                            <DropdownMenuContent className="p-2 bg-white w-[181px] font-supreme text-base tracking-[0.5px] flex flex-col gap-2">
                                <DropdownMenuItem className="flex items-center gap-[3px] font-normal">
                                    <Link href={AppRoutes.ADD_EMPLOYEE} className="flex w-full items-center gap-1">
                                        <span className="w-[30px] h-[30px] bg-[#E7E7E7] justify-center items-center flex rounded-full">
                                            <LucideLink className="size-[18px]" />
                                        </span>
                                        <span>Manually</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <AddEmployeeModal />
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    <div className='flex flex-col gap-6 p-5 shadow-lg border-lg h-full'>
                        <div className="flex flex-wrap gap-8 gap-y-2 w-full justify-between items-center">
                            <div className="flex max-w-[366px] h-9 w-full">
                                <Input
                                    placeholder="Search here..."
                                    // iconLeft={<Search className="text-grey-200" />}
                                    className="text-grey-200 h-9 w-full lg:w-[366px] py-2 px-3"
                                />
                            </div>
                            <div className='flex gap-[20px]'>
                                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                                    <DialogTrigger className="py-2 px-3 border border-[#B5B5B5] h-[36px] rounded-lg flex justify-center items-center text-[#131313] font-supreme !shadow-none hover:!shadow-sm">
                                        Edit
                                        <Edit3 className="size-4 ml-2 p-[1px]" />
                                    </DialogTrigger>
                                    <DepartmentModal
                                        id={id as string}
                                        option={"EDIT"}
                                        setDialogOpen={setDialogOpen} setOpen={setOpen} />
                                </Dialog>
                                <DepartmentSuccessModal
                                    title="Edit Department"
                                    description="Department Edited"
                                    open={open}
                                    setOpen={setOpen}
                                />
                                <Button className="py-2 px-3 border border-[#B5B5B5] h-[36px] rounded-lg flex justify-center text-[#131313] font-supreme !shadow-none hover:!shadow-sm">
                                    Download List
                                    <Download className="size-4 ml-2 p-[1px]" />
                                </Button>
                            </div>
                        </div>

                        <DataTable
                            pagination={paginate}
                            setPagination={(updater: any) =>
                                setPaginate((prev: any) =>
                                    typeof updater === "function" ? updater(prev) : updater
                                )}
                            columns={departmentEmployeesColumn}
                            data={employees}
                            count={res?.data.totalResults}
                            isPending={isFetching}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DepartmentDetails