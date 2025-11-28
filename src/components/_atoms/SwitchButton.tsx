import { LayoutGrid, List } from "lucide-react";

const SwitchButton = ({
  isListSelected,
  handleToggle,
}: {
  isListSelected: boolean;
  handleToggle: () => void;
}) => {
  return (
    <div
      onClick={handleToggle}
      className={`relative h-[36px] w-[80px] rounded-[20px] border-[1px] border-primary-600 cursor-pointer flex items-center transition-all   `}
    >
      <div
        className={`h-[36px] w-[36px] bg-primary-600 rounded-full transition-all  ${isListSelected
          ? "translate translate-x-[44px]"
          : "translate translate-x-[0%]"
          }`}
      ></div>
      <div className="w-[80px] absolute top-0 bottom-0 left-0 right-0 z-50 flex items-center justify-between">
        <span
          className={`h-[36px] w-[36px] flex justify-center items-center transition-colors cursor-pointer duration-300 size-8 p-2 rounded-full ${isListSelected ? "text-primary-600" : "text-white"
            }`}
        >
          <List strokeWidth={2} size={16} />
        </span>
        <span
          className={`h-[36px] w-[36px] flex justify-center items-center transition-colors cursor-pointer duration-300 size-8 p-2 rounded-full ${isListSelected ? "text-white" : "text-primary-600"
            }`}
        >
          <LayoutGrid strokeWidth={2} size={16} />
        </span>
      </div>
    </div>
  );
};

export default SwitchButton;
