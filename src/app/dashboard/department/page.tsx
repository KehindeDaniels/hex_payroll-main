"use client"
import { GradientButton } from '@/components/_atoms/GradientButton';
import Heading from '@/components/_atoms/Heading';
import DepartmentModal from '@/components/modals/AddDepartmentModal';
import DepartmentSuccessModal from '@/components/modals/DepartmentSuccessModal';
import { departmentColumns } from '@/components/table/columns/departmentColumns';
import { DataTable } from '@/components/table/data-table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer } from '@/components/ui/chart';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/useDebounce';
import { useDepartmentTable } from '@/services/queries';
import { getLatestPercentageChange, groupByMonth } from '@/utils/helpers';
import { ArrowUp, Building, Download, Plus } from 'lucide-react';
import { useState } from 'react';
import { Area, AreaChart, CartesianGrid } from 'recharts';
import { useRouter } from "next/navigation";

const Department = () => {
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false)
  const [paginate, setPaginate] = useState({
    pageIndex: 0,
    pageSize: 10
  })

  const debouncedFilters = useDebounce(filter, 300);
    const router = useRouter();
  const { data, isFetching } = useDepartmentTable({
    page: paginate.pageIndex + 1,
    limit: paginate.pageSize,
    filters: { name: debouncedFilters }
  })

  const departments = data?.data.results || []
  const count = data?.data.totalResults
  const chartData = data?.data.chartData

  const chartConfig = {
    employees: {
      label: "Count",
      color: "hsla(243, 75%, 59%, 1)",
    },
  } satisfies ChartConfig

  const handleOpen = () => {
    setDialogOpen(true)
  }

  const groupedData = groupByMonth(departments);
  const latestChange = getLatestPercentageChange(groupedData);


  return (
    <div className="grid py-7 mb-[51px]">
      <div className="flex w-full justify-between items-center">
        <Heading size="md" alignment="left" as="h3" className="font-medium">
          Department
        </Heading>
      </div>

      <Card className="mt-8 flex flex-col justify-center p-[18px] w-[291px] h-[149px] rounded-[10px] border border-[#B5B5B5] shadow-none">
        <CardTitle className="flex justify-start ">
          <div className="flex justify-center items-center gap-[7px]">
            <div className="size-[41px] rounded-full bg-[#1B1C1E] flex justify-center items-center">
              <Building className="size-[18px] text-white" />
            </div>
            <Heading size="sm" alignment="left" as="h4" className="text-sm font-semibold tracking-[0.1px] text-[#131313]">
              Total Departments
            </Heading>
          </div>
        </CardTitle>

        <CardContent className="flex justify-between p-0">
          <div className="mt-6">
            <div className="flex">
              <span className="text-[#131313] font-semibold text-[22px] mr-[8px]">
                {count}
              </span>
              <div className="flex justify-center items-center">
                <span className="flex justify-center items-center size-[22px] rounded-full bg-[#ADFFAD] mr-[4px]">
                  <ArrowUp className="size-[14px] text-[#008000]" />
                </span>
                <span className="text-[#008000] text-[12px] font-medium tracking-[0.4px]">
                  {Number(latestChange?.percentageChange) > 0 ? "+" : ""}
                  {latestChange?.percentageChange}%
                </span>
              </div>
            </div>
          </div>

          {chartData && (<ChartContainer className="min-h-[50px] min-w-[100px]" config={chartConfig}>
            <AreaChart
              accessibilityLayer
              data={chartData}
            >
              <CartesianGrid vertical={false} horizontal={false} />
              <Area
                dataKey="count"
                type="natural"
                fill="hsla(270, 100%, 95%, 1)"
                fillOpacity={0.4}
                stroke="hsla(243, 75%, 59%, 1)"

              />
            </AreaChart>
          </ChartContainer>)}
        </CardContent>
      </Card>



      <div className="mt-8 mb-6 flex flex-wrap md:flex-nowrap gap-y-2 w-full justify-between items-center">
        <div>
          <Input
            placeholder="Department name..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="text-grey-200 h-9 w-full lg:w-[366px] py-2 px-3"
          />

        </div>

        <div className="flex first-letter:flex gap-[20px] items-center">
          <Button className="border border-[#131313] rounded-lg flex h-fit text-grey-500 !shadow-none hover:!shadow-sm">
            Download List
            <Download className="size-4 ml-2 p-[1px]" />
          </Button>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <GradientButton
              type='button'
              onClick={handleOpen}
              className="bg-custom-gradient px-3 text-white rounded-[5px] text-sm relative overflow-hidden lg:w-
              [181px] h-12 flex justify-center items-center">
              <div className='flex justify-center items-center gap-1 cursor-pointer'>
                <Plus /> Add Department
              </div>
            </GradientButton>
            <DepartmentModal option={"CREATE"} setDialogOpen={setDialogOpen} setOpen={setOpen} />
          </Dialog>
          <DepartmentSuccessModal
            title="Add Department"
            description="Department Added"
            open={open}
            setOpen={setOpen}
          />
        </div>
      </div>

      <DataTable
        pagination={paginate}
        setPagination={(updater: any) =>
          setPaginate((prev) =>
            typeof updater === "function" ? updater(prev) : updater
          )}
        columns={departmentColumns}
        data={departments}
        count={data?.data.totalResults}
        isPending={isFetching}
        emptyState={{
          message: "You have not created any payroll yet!",
          actionLabel: "Schedule",
          onAction: () => router.push("/dashboard/newpayment"),
        }}
      />

    </div >
  )
}

export default Department
