import { cn } from "@/lib/utils";
import { VariantProps, cva } from "class-variance-authority";
import { FC, HTMLAttributes } from "react";

const headingVariants = cva("font-bold leading-tight", {
  variants: {
    size: {
      default: "text-2xl",
      lg: "text-4xl",
      md: "text-3xl",
      sm: "text-xl",
      xs: "text-lg",
    },
    alignment: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
  },
  defaultVariants: {
    size: "default",
    alignment: "left",
  },
});

interface HeadingProps
  extends HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

const Heading: FC<HeadingProps> = ({
  className,
  size,
  alignment,
  as: Tag = "h2",
  children,
  ...props
}) => {
  return (
    <Tag
      className={cn(headingVariants({ size, alignment }), className)}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Heading;
