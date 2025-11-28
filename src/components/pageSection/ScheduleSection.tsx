"use client";
import { useLoginCalendar } from "@/services/queries";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { DatePicker } from "@mui/x-date-pickers";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Button } from "../ui/button";

interface ScheduleItem {
  title: string;
  location: string;
  time: string;
}

const scheduleData: ScheduleItem[] = [
  {
    title: "Team Meeting",
    location: "Online meeting",
    time: "9:00 AM - 10:00 AM",
  },
  {
    title: "Weekly Meeting",
    location: "On-site",
    time: "2:00 PM - 3:00 PM",
  },
  {
    title: "Team Sync",
    location: "Online",
    time: "3:00 PM - 4:00 PM",
  },
  {
    title: "Project Kickoff",
    location: "On-site",
    time: "5:00 PM - 6:00 PM",
  },
];

const ScheduleSection: React.FC = () => {
  const [date, setDate] = useState<Date | null>(new Date());
  const router = useRouter()

  const { data } = useLoginCalendar()

  const googleCalendarLogin = () => {
    window.location.href = data?.data.url;
  };

  return (
    <div className="grid font-supreme justify-items-start md:justify-items-center gap-[14px] p-4 pt-6 pb-4 shadow-sm border rounded-lg">
      <div className="justify-self-start w-full">
        <DatePicker
          orientation="landscape"
          className="py-[15px] w-full"
          value={date}
          sx={{
            '& .MuiInputBase-root': {
              color: '#1B1C1E',
              borderRadius: '8px',
              height: 50,
              fontFamily: 'Supreme',
              backgroundColor: '#F6F6F6',
              borderColor: 'gray',
              '&:focus': {
                borderColor: '#9333ea',
              },
            },
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: 'transparent',
            },
            '& .MuiInputBase-input': {
              fontSize: 14,
              color: '#1B1C1E',
            },
          }}
          onChange={(date) => setDate(date)}
        />
      </div>
      <div className="grid gap-2 w-full max-h-[184px] overflow-y-scroll mt-2 mb-5 text-center">
        No new events for today
        {/* {scheduleData.map((item, index) => (
          <ScheduleItemCard key={index} item={item} index={index} />
        ))} */}
      </div>
      <div className="flex flex-col gap-4 items-center justify-center w-full">
        <Button
          onClick={googleCalendarLogin}
          className="text-white bg-custom-gradient rounded-[4px] p-[10px] w-fit"
        >Sign In to Google Calendar</Button>
        <Button
          variant='ghost'
          onClick={() => router.push(`${AppRoutes.CALENDAR}`)}
          className="text-primary-500 border-primary-500 rounded-[4px] p-[10px] w-fit hover:bg-none hover:scale-105">
          View More Schedule
          <ChevronRight className="size-4 ml-1" />
        </Button>
      </div>

    </div>
  );
};

export default ScheduleSection;
