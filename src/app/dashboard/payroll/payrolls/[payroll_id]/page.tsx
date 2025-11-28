"use client";
import Heading from "@/components/_atoms/Heading";
import Loader from "@/components/_atoms/Loader";
import BasicCard from "@/components/cards/BasicCard";
import { employeePayrollColumn } from "@/components/table/columns/employeePayrollColumns";
import { DataTable } from "@/components/table/data-table";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { useEmployeeCsv, useGetPayrollEmployees } from "@/services/queries";
import { formatCurrency } from "@/utils/helpers";
import { Download, Filter } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { BsPeople } from "react-icons/bs";
import { CiMoneyBill } from "react-icons/ci";
import { FaArrowLeftLong } from "react-icons/fa6";
import { formatAmount } from "../../../../../utils/helpers";


const Page = () => {
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState({
        first_name: "",
        designation: "",
        status: "",
    });
    const [appliedFilters, setAppliedFilters] = useState(filters);
    const [debouncedSearch, setDebouncedSearch] = useState(search);
    const [paginate, setPaginate] = useState({
        pageIndex: 0,
        pageSize: 10,
    });
    const router = useRouter();
    const { payroll_id } = useParams();

    const { fetchCsv } = useEmployeeCsv();
    const { data, isFetching } = useGetPayrollEmployees({
        page: paginate.pageIndex + 1,
        limit: paginate.pageSize,
        payroll_id: payroll_id as string,
        filters: { ...appliedFilters },
    });
    const employees = data?.data.results || []
    const payroll = data?.data || {
        title: "",
        payrollAmount: 0,
        status: "ACTIVE"
    }
    const applyFilters = () => {
        setAppliedFilters(filters);
    };

    const clearFilters = () => {
        setFilters({ first_name: "", designation: "", status: "" });
        setAppliedFilters({ first_name: "", designation: "", status: "" });
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [search]);


    /////////////DOWNLOAD CSV////////////////
    const downloadCsv = async () => {
        try {
            setLoading(true)
            const csvData = await fetchCsv();
            const blob = new Blob([csvData], { type: "text/csv" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "Employees.csv";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            setLoading(false)
        } catch (error) {
            setLoading(false)
            toast({
                variant: "destructive",
                title: "Error downloading CSV",
                description: "Failed to download CSV. Please try again.",
            })
            console.error("Error downloading CSV:", error);
        }
    };

    return (
        <div className="pb-12 flex flex-col gap-2 justify-center items-center">
            <div className="mt-5 w-full flex justify-between items-center">
                <div className="w-full flex justify-start items-center gap-8 text-3xl">
                    <FaArrowLeftLong className="cursor-pointer" onClick={() => router.back()} />

                    <p className="capitalize">{payroll.title}</p>
                </div>

            </div>
            <div className="flex flex-col justify-center items-start w-full mt-6">
                <div className="flex gap-4 justify-start items-center w-full">
                    <BasicCard
                        title={"Payroll Amount"}
                        value={formatCurrency(formatAmount(payroll?.payrollAmount ?? 0), "NGN")}
                        icon={<CiMoneyBill />}
                    />
                    <BasicCard
                        title={"Pending Payments"}
                        value={formatCurrency(formatAmount(payroll?.payrollAmount - payroll?.totalAmountPaid), "NGN")}
                        icon={<CiMoneyBill />}
                    />
                    <BasicCard
                        title={"Paid Payments"}
                        value={formatCurrency(formatAmount(payroll?.totalAmountPaid ?? 0), "NGN")}
                        icon={<CiMoneyBill />}
                    />
                    <BasicCard
                        title={"Total Employees"}
                        value={payroll?.totalEmployeePayrolls ?? 0}
                        icon={<BsPeople />}
                    />
                </div>
            </div>

            <div className="flex flex-col gap-6 mt-8 w-full">
                <div className="flex w-full justify-between items-center">
                    <Heading
                        size="sm"
                        alignment="left"
                        as="h3"
                        className="text-2xl font-bold"
                    >
                        Employee List
                    </Heading>

                    <div className='flex gap-2'>
                        <PayrollFilter
                            filters={filters}
                            setFilters={setFilters}
                            clearFilters={clearFilters}
                            onApplyFilters={applyFilters}
                        />

                        {/* <Input
                            placeholder="Search"
                            iconLeft
                            className="text-grey-200 h-9 w-[18.4rem] py-2 px-3"
                        /> */}

                        <Button
                            disabled={loading}
                            onClick={downloadCsv}
                            className="border border-[#B5B5B5] h-9 w-[158px] rounded-lg  !shadow-none hover:!shadow-sm">
                            {loading ? <Loader /> :
                                <div className="flex justify-center text-grey-500 gap-2">
                                    Download Report
                                    <Download className="size-4 p-[1px]" />
                                </div>
                            }
                        </Button>
                    </div>
                </div>
                <div className="grid overflow-auto">
                    <DataTable
                        isPending={isFetching}
                        pagination={paginate}
                        setPagination={(updater: any) =>
                            setPaginate((prev: any) =>
                                typeof updater === "function" ? updater(prev) : updater
                            )
                        }
                        columns={employeePayrollColumn}
                        data={employees}
                        count={paginate.pageSize}
                    />
                </div>
            </div>
        </div>
    )
};

export default Page;



const PayrollFilter = ({
    filters,
    setFilters,
    onApplyFilters,
    clearFilters,
}: {
    filters: {
        first_name: string;
        designation: string;
        status: string;
    };
    setFilters: React.Dispatch<React.SetStateAction<typeof filters>>;
    onApplyFilters: () => void;
    clearFilters: () => void;
}) => {
    const handleFilterChange = useCallback(
        (key: keyof typeof filters, value: string) => {
            setFilters((prev) => ({ ...prev, [key]: value }));
        },
        [setFilters]
    );

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Filters
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[300px] p-4">
                <DropdownMenuLabel className="mb-2 text-sm font-semibold">
                    Filter Payroll
                </DropdownMenuLabel>
                <div className="grid gap-3">
                    {/* First Name (optional, uncomment if needed) */}
                    {/* <div>
              <label className="text-sm font-medium">First Name</label>
              <Input
                placeholder="Enter first name"
                value={filters.first_name}
                onChange={(e) => handleFilterChange("first_name", e.target.value)}
              />
            </div> */}

                    <div>
                        <label className="text-sm font-medium">Designation</label>
                        <Input
                            className="h-10"
                            placeholder="Employee first name"
                            value={filters.first_name}
                            onChange={(e) => handleFilterChange("first_name", e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Status</label>
                        <Select
                            onValueChange={(value) => handleFilterChange("status", value)}
                            value={filters.status || ""}
                        >
                            <SelectTrigger className="h-10">
                                <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="PAID">PAID</SelectItem>
                                <SelectItem value="FAILED">FAILED</SelectItem>
                                <SelectItem value="EXCLUDED">EXCLUDED</SelectItem>
                                <SelectItem value="REVERSED">REVERSED</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <DropdownMenuSeparator className="my-4" />

                <div className="flex justify-end gap-2">
                    <Button variant="secondary" size="sm" onClick={clearFilters}>
                        Clear
                    </Button>
                    <Button variant="outline" size="sm" onClick={onApplyFilters}>
                        Apply
                    </Button>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};
