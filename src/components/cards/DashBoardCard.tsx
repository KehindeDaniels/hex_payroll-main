"use client";
import { UsersRound } from "lucide-react";
import React from "react";

// Define the props type
interface DashBoardCardProps {
  title: string;
  description: string;
  count: string | number;
  icon?: React.ReactNode;
}

const DashBoardCard: React.FC<DashBoardCardProps> = ({
  title,
  description,
  count,
  icon = (
    <UsersRound width={24} height={24} className="text-black font-[200]" />
  ), // Default icon
}) => {
  return (
    <>
      <div className="perspective perspective-origin-center relative cursor-pointer rounded-[8px] flex w-full ">
        <div
          style={{
            background:
              "linear-gradient(2.7deg, #0B0527 -6.69%, #181C1E 106.68%)",
            // "linear-gradient(2.7deg, #004953 -6.69%,  #002f34 106.68%)",
          }}
          className=" cursor-pointer w-full relative h-[196px] p-[24px] group/dash  transform hover:[transform:rotateX(25deg)] transition duration-300 ease-in-out rounded-[8px] overflow-hidden"
        >
          <div className="z-10 flex flex-col w-full h-full justify-between text-white">
            <div className="flex flex-col">
              <h3 className="text-[22px] font-semibold">{title}</h3>
              <p className="text-xs font-normal font-supreme text-grey-55">
                {description}
              </p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-[22px] font-semibold">{count}</p>
              <div className="flex items-center justify-center rounded-full p-1 h-[56px] w-[56px] bg-white">
                {icon}
              </div>
            </div>
          </div>
          <div className="group-hover/dash:rotation origin-center w-fit h-fit absolute top-[0px] right-[0px]   ">
            <div className="absolute bg-grey-200/40 size-12 rounded-full top-[-25px] right-[40px] scale-[1.5]" />
            <div className="absolute bg-grey-200/40 size-11 rounded-full top-[-10px] right-[-0px] scale-[1.5]" />
            <div className="absolute  bg-grey-200/40 size-12 rounded-full top-[40px] -right-[15px] scale-[1.5]" />
          </div>
        </div>
        {/* <Image src={cardBg} alt="vectorImg" fill className="-z-10" /> */}
      </div>
    </>
  );
};

export default DashBoardCard;
