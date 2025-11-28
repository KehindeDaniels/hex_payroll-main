import { Skeleton } from "../ui/skeleton";

<Skeleton className="bg-white flex flex-col items-center gap-3 shadow-md size-[250px] rounded-full border-[10px] border-gray-200 " />


import React from 'react'

type Props = {}

const PieChartLoader = (props: Props) => {
    return (
        <div className="w-full flex flex-col gap-4 justify-center tems-center ">
            <Skeleton className=" w-[250px] bg-gray-200 h-8" />
            <div className="flex gap-10">
                <Skeleton className="bg-white flex flex-col items-center gap-3 shadow-md size-[250px] rounded-full border-[40px] border-gray-200 " />
                <Skeleton className=" h-[250px] bg-gray-200 w-12" />
            </div>

        </div>
    )
}

export default PieChartLoader