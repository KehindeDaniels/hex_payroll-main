import React from "react";

interface ContactInfoProps {
  icon?: React.ReactNode;
  info: string;
  className?: string;
  isLoading?: boolean;
}

const ContactInfo: React.FC<ContactInfoProps> = ({
  icon,
  info,
  className,
  isLoading,
}) => (
  <div
    className={` flex w-full items-center gap-[4px] text-grey-400 ${className}`}
  >
    {icon}
    <p
      className={`${
        isLoading && "h-[16px] w-[91px] sk_bg"
      } truncate text-[12px] font-supreme text-grey-400 truncate leading-[16px] tracking-[0.4px] `}
    >
      {info}
    </p>
  </div>
);

export default ContactInfo;
