import { useState, useEffect, useCallback } from 'react';
import getMonthInfo from "@/utils/getMonthInfo";

interface UseDateSelection {
    selectedYear: number;
    selectedMonthNumber: number;
    selectedDay: string | null;
    daysInSelectedMonth: number;
    isOpenCalendar: boolean;
    setSelectedYear: (year: number) => void;
    setSelectedMonthNumber: (month: number) => void;
    setSelectedDay: (day: string | null) => void;
    setIsOpenCalendar: (isOpen: boolean) => void;
    handleYearChange: (year: string) => void;
    handleMonthChange: (monthName: string) => void;
    handleDaySelect: (day: string | null) => void;
    toggleCalendar: () => void;
}

const useDateSelection = (initialYear: number, initialMonthNumber: number): UseDateSelection => {
    const [selectedYear, setSelectedYear] = useState(initialYear);
    const [selectedMonthNumber, setSelectedMonthNumber] = useState(initialMonthNumber);
    const [selectedDay, setSelectedDay] = useState<string | null>("1");
    const [daysInSelectedMonth, setDaysInSelectedMonth] = useState(getMonthInfo(initialYear, initialMonthNumber)?.daysInMonth || 0);
    const [isOpenCalendar, setIsOpenCalendar] = useState(false);

    useEffect(() => {
        const monthInfo = getMonthInfo(selectedYear, selectedMonthNumber);
        if (monthInfo) {
            setDaysInSelectedMonth(monthInfo.daysInMonth);
        }
    }, [selectedYear, selectedMonthNumber]);

    const handleYearChange = useCallback((year: string) => {
        setSelectedYear(parseInt(year, 10));
    }, [setSelectedYear]);

    const handleMonthChange = useCallback((monthName: string) => {
        const monthIndex = new Date(Date.parse(monthName + " 1, 2000")).getMonth() + 1;
        setSelectedMonthNumber(monthIndex);
    }, [setSelectedMonthNumber]);

    const handleDaySelect = useCallback((day: string | null) => {
        setSelectedDay(day);
        setIsOpenCalendar(false);
    }, [setSelectedDay, setIsOpenCalendar]);

    const toggleCalendar = useCallback(() => {
        setIsOpenCalendar(prevState => !prevState);
    }, [isOpenCalendar]);


    return {
        selectedYear,
        selectedMonthNumber,
        selectedDay,
        daysInSelectedMonth,
        isOpenCalendar,
        setSelectedYear,
        setSelectedMonthNumber,
        setSelectedDay,
        setIsOpenCalendar,
        handleYearChange,
        handleMonthChange,
        handleDaySelect,
        toggleCalendar,
    };
};

export default useDateSelection;