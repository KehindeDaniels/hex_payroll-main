import React from "react";
import Heading from "./Heading";
import { Check } from "lucide-react";

type Props = {
  tab: number;
};

const AddEmployeeDivider = ({ tab }: Props) => {
  const BiodataTabs = [
    {
      title: "Personal Data",
      tab: 1,
    },
    {
      title: "Work Data",
      tab: 2,
    },
    {
      title: "Documents",
      tab: 3,
    },
    {
      title: "Payment",
      tab: 4,
    },
    {
      title: "Next of Kin",
      tab: 5,
    },
  ];

  return (
    <div className="w-full pl-[58px] flex flex-col gap-6">
      <section className="flex gap-6 items-center">
        {BiodataTabs.map((tabs, i) => (
          <div key={i} className="flex justify-center items-center">
            <div className="flex items-center gap-[8px] justify-center">
              <div
                // style={i < BiodataTabs.length - 1 ? dividerStyle : ""}
                className={`hidden size-[23px] md:grid place-items-center border-[1.5px] border-grey-110 rounded-full ${tab >= i ? "bg-primary-600" : ""
                  } `}
              >
                {
                  <Check
                    className={`size-[11px] ${tab >= i ? "text-[#F3E7FF]" : "text-grey-900/50 "
                      }`}
                    strokeWidth={3}
                  />
                }
              </div>

              <p
                className={`font-supreme flex text-[16px] leading-[24px] tracking-[0.15px] font-[600] ${tab >= i
                  ? "text-primary-600 border-b-[2px] border-b-black pb-[8px]"
                  : "text-black/50 "
                  }`}
              >
                {tabs.title}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default AddEmployeeDivider;
