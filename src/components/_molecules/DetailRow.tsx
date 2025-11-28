import { format } from "date-fns";
import React from "react";

interface DetailRowProps {
  label: string;
  value: any;
  isLoading?: boolean;
}

const DetailRow = ({ label, value, isLoading }: DetailRowProps) => (
  <div className="flex flex-wrap items-center justify-between gap-1 text-grey-400">
    {!isLoading && (
      <p className="text-grey-300 text-wrap font-supreme leading-[16px] text-[11px]">
        {label}
      </p>
    )}
    <p
      className={`${
        isLoading && "h-[20px] w-full sk_bg"
      } text-grey-500 text-wrap font-supreme leading-[20px] tracking-[0.1px] text-[14px]`}
    >
      {value}
    </p>
  </div>
);

export default DetailRow;

// { format(value, "MMMM dd, yyyy") }
