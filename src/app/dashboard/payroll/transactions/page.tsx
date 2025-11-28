"use client";
import Heading from "@/components/_atoms/Heading";
import Loader from "@/components/_atoms/Loader";
import BasicCard from "@/components/cards/BasicCard";
import { transactionColumns } from "@/components/table/columns/transactionColumns";
import { DataTable } from "@/components/table/data-table";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { useEmployeeCsv, useGetTransactions } from "@/services/queries";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { formatAmount, formatCurrency } from "@/utils/helpers";
import { Download, Filter } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CiMoneyBill } from "react-icons/ci";
import { FaArrowLeftLong } from "react-icons/fa6";

type Props = {};
const Page = (props: Props) => {
    const [loading, setLoading] = useState(false)
    const [paginate, setPaginate] = useState({
        pageIndex: 0,
        pageSize: 10,
    });
    const router = useRouter();

    const { data, isFetching } = useGetTransactions({
        page: paginate.pageIndex + 1,
        limit: paginate.pageSize,
    });

    const transactions = data?.data?.results || []
    console.log("transactions", transactions)

    const { fetchCsv } = useEmployeeCsv();

    ///////////DOWNLOAD CSV////////////////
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

                    <p className="capitalize">Transactions</p>
                </div>

            </div>
            <div className="flex justify-between items-end w-full mt-6">
                <div className="flex gap-4 items-center w-fit ">
                    <BasicCard
                        title={"Total Amount Funded"}
                        value={data ? formatCurrency(formatAmount(data?.data.totalAmountCredited), "NGN") : "-.-"}
                        icon={<CiMoneyBill />}
                    />
                    <BasicCard
                        title={"Total Amount Debited"}
                        value={data ? formatCurrency(formatAmount(data?.data.totalAmountDebited), "NGN") : "-.-"}
                        icon={<CiMoneyBill />}
                    />
                </div>
                <Link
                    className="bg-black text-white rounded-sm font-supreme text-sm w-[7.5rem] p-[0.65rem] flex justify-center items-center"
                    href={`${AppRoutes.FUND_ACCOUNT}`}>
                    Fund
                </Link>
            </div>

            <div className="flex flex-col gap-6 mt-8 w-full">
                <div className="flex w-full justify-between items-center">
                    <Heading
                        size="sm"
                        alignment="left"
                        as="h3"
                        className="text-2xl font-bold"
                    >
                        Payment History
                    </Heading>

                    <div className='flex gap-2'>
                        <Button className="border border-[#B5B5B5] rounded-lg flex h-9 text-grey-500 !shadow-none hover:!shadow-sm">
                            Filter <Filter className="size-4 ml-2 p-[1px]" />
                        </Button>

                        <Button
                            disabled={loading}
                            // onClick={downloadCsv}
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
                        columns={transactionColumns}
                        data={transactions}
                        count={data?.data.totalResults}
                    />
                </div>
            </div>
        </div>
    )
};

export default Page;
