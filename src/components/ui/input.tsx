import * as React from "react";

import { cn } from "@/lib/utils";
import { CalendarIcon, Clock3, Search } from "lucide-react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  iconLeft?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, iconLeft, type, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <input
          type={type}
          className={cn(
            "flex h-[50px] py-[15px] font-supreme font-normal text-[#1B1C1E] px-5 w-full rounded-[5px] border border-input bg-transparent text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            className,
            iconLeft ? "pl-10" : ""
          )}
          ref={ref}
          {...props}
        />
        {iconLeft && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Search />
          </div>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
