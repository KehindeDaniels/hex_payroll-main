import { Skeleton } from "@/components/ui/skeleton"

export function FormLoader() {
    return (
        <Skeleton className="bg-grey-120 border flex flex-col w-full gap-6 shadow-md px-6 pt-[30px] pb-[71px] h-full" />
    )
}


export function OverViewLoader() {
    return (
        <Skeleton className="bg-white flex flex-col items-center gap-3 shadow-md h-fit w-full md:w-[242px]">
            <Skeleton className="bg-slate-200 w-[242px] lg:w-full h-[189px]" />
            <div className="flex flex-col gap-2">
                <Skeleton className="h-10 w-[242px] bg-grey-200" />
                <Skeleton className="h-10 w-[242px] bg-grey-200" />
            </div>

            <div className="flex flex-col items-center gap-2 w-full">
                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <Skeleton key={i} className="bg-primary-50 h-10 rounded-none w-full" />
                ))}
            </div>
        </Skeleton>
    )
}

export function DepartmentOverviewLoader() {
    return (
        <Skeleton className="flex flex-col items-center gap-3 shadow-md h-fit min-w-[242px]">
            <Skeleton className="bg-slate-200 w-[242px] lg:w-full h-[189px]" />
            <div className="flex flex-col gap-2">
                <Skeleton className="h-10 w-[242px] bg-grey-200" />
                <Skeleton className="h-10 w-[242px] bg-grey-200" />
            </div>
            {/* <Skeleton className="h-16 w-full bg-slate-300" /> */}
            <div className="flex flex-col items-center gap-2 w-full">
                {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="bg-grey-50 h-8 rounded-none w-full" />
                ))}
            </div>
        </Skeleton>
    )
}