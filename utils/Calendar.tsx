import React, {useState, useEffect, useRef} from 'react';
import useOutsideClick from "@/hooks/useOutsideClickClose";

interface Week {
    days: (string | null)[];
}

interface MonthCalendarProps {
    year: number;
    monthNumber: number;
    selectedDay: string | null;
    onDaySelect: (day: string | null) => void;
    isOpen: boolean;
    onClose: () => void;
}

const Calendar: React.FC<MonthCalendarProps> = (
    {
        year,
        monthNumber,
        selectedDay,
        onDaySelect,
        isOpen,
        onClose,
    }) => {
    const [weeksInMonth, setWeeksInMonth] = useState<Week[]>([]);
    const selectedRef = useRef<HTMLDivElement>(null);

    useOutsideClick(selectedRef,onClose);

    useEffect(() => {
        const daysInMonth = new Date(year, monthNumber, 0).getDate();
        const firstDayOfMonthJS = new Date(year, monthNumber - 1, 1).getDay(); // 0 (Sunday) to 6 (Saturday)
        const firstDayOfMonthMondayBased = (firstDayOfMonthJS === 0 ? 6 : firstDayOfMonthJS - 1); // Convert to 0 (Mon) to 6 (Sun)

        const daysArray = Array.from({ length: daysInMonth }, (_, i) => (i + 1).toString());
        const weeks: Week[] = [];
        let currentWeek: (string | null)[] = [];
        let dayIndex = 0;


        for (let i = 0; i < firstDayOfMonthMondayBased; i++) {
            currentWeek.push(null);
        }


        while (dayIndex < daysInMonth) {
            currentWeek.push(daysArray[dayIndex++]);
            if (currentWeek.length === 7) {
                weeks.push({ days: currentWeek });
                currentWeek = [];
            }
        }

        // Add trailing nulls to the last week if it's not full
        if (currentWeek.length > 0) {
            while (currentWeek.length < 7) {
                currentWeek.push(null);
            }
            weeks.push({ days: currentWeek });
        }

        setWeeksInMonth(weeks);
    }, [year, monthNumber]);

    if (!isOpen) {
        return null;
    }



    return (
        <div  ref={selectedRef} className="absolute w-[160px] left-0 right-0 top-full bg-text_beige z-50 shadow-md p-2">
            <span className="text-[10px]">mon|tue|wen|thu|fri|sut|sun </span>
            {weeksInMonth.map((week, index) => (
                <div key={index} className="flex gap-2 w-[140px]">
                    {week.days.map((day, dayIndex) => (
                        <button
                            key={dayIndex}
                            className={`w-8 h-8  flex items-center justify-center text-[12px] ${
                                day ? 'cursor-pointer hover:bg-text_green hover:text-text_beige' : 'text-gray-400 cursor-default'
                            } ${selectedDay === day ? 'bg-text_green text-text_beige' : ''}`}
                            onClick={() => onDaySelect(day)}
                            disabled={!day}
                        >
                            {day}
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default Calendar;