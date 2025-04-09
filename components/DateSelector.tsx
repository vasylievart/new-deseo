import React from "react";
import CustomSelect from "@/components/CustomSelect";
import Calendar from "@/utils/Calendar";

interface DateSelector {
    title: string;
    year: number;
    monthNumber: number;
    day: string | null;
    daysInMonth: number;
    yearOptions: string[];
    monthOptions: string[];
    isOpen: boolean;
    onYearChange: (year: string) => void;
    onMonthChange: (month: string) => void;
    onDaySelect: (day: string | null) => void;
    toggleCalendar: () => void;
}

const DateSelector: React.FC<DateSelector> = (
    {
        title,
        year,
        monthNumber,
        day,
        daysInMonth,
        yearOptions,
        monthOptions,
        isOpen,
        onYearChange,
        onMonthChange,
        onDaySelect,
        toggleCalendar
    }) => {
    return (
        <div className="flex flex-col">
            <h3 className="text-[18px]">{title}:</h3>
            <div className="flex flex-row gap-2">
                <span className="text-[12px]">
                    Year
                    <CustomSelect options={yearOptions} value={year.toString()} onChange={onYearChange} />
                </span>
                <span className="text-[12px]">
                    Month
                    <CustomSelect options={monthOptions} value={monthOptions[monthNumber - 1]} onChange={onMonthChange} />
                </span>
                <span className="text-[12px]">
                    Day
                    <div className="relative">
                        <div
                            className="w-[90px] h-[30px] border rounded flex items-center justify-center bg-text_beige text-text_green text-[14px] cursor-pointer"
                            onClick={toggleCalendar}
                        >
                            {day || "Day"}
                        </div>
                        <Calendar
                            year={year}
                            monthNumber={monthNumber}
                            selectedDay={day}
                            onDaySelect={onDaySelect}
                            isOpen={isOpen}
                            onClose={toggleCalendar}
                        />
                    </div>
                </span>
            </div>
            <p className="text-[12px]">Selected Date: {year}-{monthNumber}-{day || "All"}</p>
            <p className="text-[12px]">Days in Month: {daysInMonth}</p>
        </div>
    );
};

export default DateSelector;
