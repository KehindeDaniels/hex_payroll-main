import React from "react";

type Props = {
  tab: number;
};

const TabDivider = ({ tab }: Props) => {
  const gradientStyle = {
    background:
      "linear-gradient(90deg, #890BFF 0%, #9B1AFD 14.29%, #AB26FB 28.57%, #B932FA 42.86%, #C63EF8 57.14%, #DD55F7 85.71%, #E761F6 100%)",
    // background: " #00bfc5",
    // background:
    //   "linear-gradient(90deg, #002f34 0%, #004953 14.29%, #00696e 28.57%, #00777e   42.86%, #009096 57.14%,#00a4ad 71.43%, #00bfc5 85.71%, #00d3d9 100%)",
  };

  return (
    <div className="grid grid-cols-3 gap-[14px] w-[400px] justify-between">
      {/* First segment always has the gradient */}
      <div style={gradientStyle} className=" h-[2px] rounded-full" />

      <div
        style={tab >= 1 ? gradientStyle : {}}
        className={` h-[2px] rounded-full ${tab < 1 ? "bg-[#B5B5B5]" : ""}`}
      />
      <div
        style={tab === 2 ? gradientStyle : {}}
        className={` rounded-full h-[2px] ${tab < 2 ? "bg-[#B5B5B5]" : ""}`}
      />
    </div>
  );
};

export default TabDivider;
