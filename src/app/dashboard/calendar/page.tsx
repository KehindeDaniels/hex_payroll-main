"use client";
import { GradientButton } from "@/components/_atoms/GradientButton";
import { useGetEvents } from "@/services/queries";
import {
    addDays,
    addMonths,
    endOfMonth,
    endOfWeek,
    format,
    isSameDay,
    isSameMonth,
    isToday,
    startOfMonth,
    startOfWeek,
    subMonths
} from "date-fns";
import { ChevronLeftCircle, ChevronRightCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoSyncCircleOutline } from "react-icons/io5";
const events = [
    { date: "2025-02-01", time: "10AM", name: "Billie A.", color: "bg-blue-500" },
    { date: "2025-02-01", time: "8AM", name: "Leny Yo.", color: "bg-yellow-500" },
    { date: "2025-02-04", time: "8AM", name: "Leny Yo.", color: "bg-red-500" },
    { date: "2025-02-06", time: "10AM", name: "Billie A.", color: "bg-blue-500" },
];

const Calendar = () => {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const router = useRouter()
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const fetchDate = format(new Date(), "yyyy-MM-dd");
    const { data } = useGetEvents(fetchDate)
    console.log("calendar events", data)

    const days = [];
    let date = startDate;

    while (date <= endDate) {
        const dayEvents = events.filter((event) => isSameDay(new Date(event.date), date));

        days.push(
            <div
                key={date.toString()}
                className={`transition-all p-2 border hover:scale-105 rounded-lg h-12 lg:h-28 flex flex-col gap-1 ${isSameMonth(date, currentMonth) ? "bg-white" : "bg-gray-100 text-gray-400"}`}
            >
                <div className='w-full flex justify-center lg:justify-end items-center'>
                    <span className={`text-lg font-semibold text-end ${isToday(date) ? "bg-gray-600 text-white rounded-md p-[2px]" : ""
                        }`}>{format(date, "dd")}</span>
                </div>
                {dayEvents.map((event, index) => (
                    <div
                        key={index}
                        className={`${event.color} text-white text-xs p-1 cursor-pointer rounded`}>
                        {event.name} {event.time}
                    </div>
                ))}
            </div>
        );

        date = addDays(date, 1);
    }

    return (
        <div className="flex flex-col p-6">
            <div className="flex flex-col gap-4 lg:flex-row items-center justify-between mb-7">
                <div className="hidden w-fit lg:flex justify-start items-center gap-8 text-3xl cursor-pointer">
                    <FaArrowLeftLong onClick={() => router.back()} />
                </div>

                <div className="flex justify-center gap-5 items-center">
                    <button onClick={prevMonth} className="text-gray-600 hover:text-black">
                        <ChevronLeftCircle />
                    </button>
                    <h2 className="text-lg font-bold">{format(currentMonth, "MMMM yyyy")}</h2>
                    <button onClick={nextMonth} className="text-gray-600 hover:text-black">
                        <ChevronRightCircle />
                    </button>
                </div>

                <GradientButton className="flex items-center justify-center px-2 py-3 rounded-lg gap-2">
                    <IoSyncCircleOutline className="w-4 h-4" />
                    Sync to Calendar
                </GradientButton>
            </div>



            {/* Calendar Grid */}
            <div
                className="grid grid-cols-7 gap-2 text-center text-sm bg-white p-4 rounded-lg shadow-md">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div
                        key={day}
                        className='font-bold text-end'
                    >
                        {day}
                    </div>
                )
                )}

                {days}
            </div>
        </div>
    );
};

export default Calendar;
