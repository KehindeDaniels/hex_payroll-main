import React from "react";

interface ScheduleItem {
  title: string;
  location: string;
  time: string;
}

interface ScheduleItemCardProps {
  item: ScheduleItem;
  index: number;
}

const ScheduleItemCard: React.FC<ScheduleItemCardProps> = ({ item, index }) => {
  // Define border colors based on index
  const borderColor =
    index % 3 === 0
      ? "border-black"
      : index % 3 === 1
      ? "border-primary-500"
      : "border-secondary-500";

  return (
    <div
      className={`flex border-l-2 ${borderColor} justify-between py-[10px] px-4 hover:bg-primary-50`}
    >
      <div className="flex flex-col">
        <p className="font-normal text-sm text-grey-500">{item.title}</p>
        <span className="font-normal text-xs text-grey-200">
          {item.location}
        </span>
      </div>
      <div className="flex items-end">
        <span className="font-normal text-xs text-grey-200 text-balance">{item.time}</span>
      </div>
    </div>
  );
};

export default ScheduleItemCard;
