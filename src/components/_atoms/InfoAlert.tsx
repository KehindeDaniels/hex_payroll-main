import Link from "next/link";
import { RiErrorWarningLine } from "react-icons/ri";

const InfoAlert = ({
  text,
  route,
  triggerText,
}: {
  route: string;
  text: string;
  triggerText: string;
}) => {
  return (
    <div className="flex items-center w-full h-12 px-[18px] py-[10px] --bg-primary-100/50 bg-[#E9EAEB] text-primary-600 text-base rounded-[8px] font-supreme tracking-[0.25px]">
      {/* <RiErrorWarningLine className="size-10 border-[1px] mr-2" /> */}
      <div className="flex items-center justify-center rounded-full border-[1.5px] border-primary-500 w-[27px] h-[27px] mr-[16px]">
        <p className="text-[16px] text-primary-500">!</p>
      </div>
      {text}
      <Link className="text-primary-600 underline ml-1" href={route}>
        {triggerText}
      </Link>
    </div>
  );
};

export default InfoAlert;
