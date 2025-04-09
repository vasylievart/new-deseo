import React, {useState, useEffect, useCallback} from 'react';
import CustomSelect from "@/components/CustomSelect";
import getCurrentMonthInfo from "@/utils/getCurrentMonthInfo";
import { ChevronDown } from "lucide-react";
import Calendar from "@/utils/Calendar";
import Visualization from "@/components/admin_dashboard/Visualization";
import CircularCategoryChart from "@/components/admin_dashboard/Circular";


interface SalesData {
    [day: number]: number;
}

const fetchSalesData = async (year: number, month: number): Promise<SalesData> => {
    const data: SalesData = {};
    const daysInMonthToGenerate = new Date(year, month, 0).getDate();
    for (let i = 1; i <= daysInMonthToGenerate; i++) {
        data[i] = Math.floor(Math.random() * 1000);
    }
    return new Promise((resolve) => setTimeout(() => resolve(data), 500));
};

const Graphic = () => {
    const jewelryData = [
        { name: 'Rings', percentage: 30, quantity: 30, color: '#FF6B6B' },
        { name: 'Necklaces', percentage: 25, quantity: 25, color: '#4ECDC4' },
        { name: 'Earrings', percentage: 20, quantity: 20, color: '#FFE66D' },
        { name: 'Bracelets', percentage: 25, quantity: 25, color: '#FFA500' },
    ];

    const accessoriesData = [
        { name: 'Bags', percentage: 40, quantity: 50, color: '#88B04B' },
        { name: 'Brooches', percentage: 35, quantity: 40, color: '#6C5B7B' },
        { name: 'Keychain', percentage: 20, quantity: 22, color: '#C06C84' },
        { name: 'Tie', percentage: 5, quantity: 6, color: '#F67280' },
    ];

    const currentMonthInfo = getCurrentMonthInfo();
    const currentYear = new Date().getFullYear();
    const currentMonthNumber = new Date().getMonth() + 1;

    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [selectedMonthNumber, setSelectedMonthNumber] = useState(currentMonthNumber);
    const [selectedDay, setSelectedDay] = useState<string | null>("1");
    const [isOpenCalendar, setIsOpenCalendar] = useState(false);
    const [salesDataForMonth, setSalesDataForMonth] = useState<SalesData>({});

    const yearOptions = ["2025", "2026"];
    const monthOptions = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const handleYearChange = useCallback((year: string) => {
        setSelectedYear(parseInt(year));
    },[]);

    const handleMonthChange = useCallback((monthName: string) => {
        const monthIndex = new Date(Date.parse(monthName + " 1, 2000")).getMonth() + 1;
        setSelectedMonthNumber(monthIndex);
    },[]);

    const handleDaySelect = useCallback((day: string | null) => {
        setSelectedDay(day);
        setIsOpenCalendar(false);
    },[]);

    const toggleCalendar = useCallback(() => {
        setIsOpenCalendar((prev) => !prev);
    },[]);

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchSalesData(selectedYear, selectedMonthNumber);
            setSalesDataForMonth((prev) => {
                if (JSON.stringify(prev) !== JSON.stringify(data)) {
                    return data;
                }
                return prev;
            });
        };
        fetchData();
    }, [selectedYear, selectedMonthNumber]);

    return (
        <div className="flex flex-col items-center">
            <div className="flex gap-4 items-center mb-4">
                <span>
                    Year
                    <CustomSelect
                        options={yearOptions}
                        defaultValue={currentYear.toString()}
                        value={selectedYear.toString()}
                        onChange={handleYearChange}
                    />
                </span>
                <span>
                    Month
                    <CustomSelect
                        options={monthOptions}
                        defaultValue={currentMonthInfo.monthName}
                        value={monthOptions[selectedMonthNumber - 1]}
                        onChange={handleMonthChange}
                    />
                </span>
                <span>
                    Day
                    <div className="relative">
                        <div
                            className="w-[89.6px] h-[29.25px] relative mb-[6px] cursor-pointer border border-transparent border-none rounded-b-none flex items-center justify-center bg-text_beige text-text_green text-[14px]"
                            onClick={toggleCalendar}
                        >
                            {selectedDay ? selectedDay : "Day"}
                            <ChevronDown className="absolute w-[16px] h-[18px] stroke-current stroke-2 ml-10"/>
                        </div>
                        <Calendar
                            year={selectedYear}
                            monthNumber={selectedMonthNumber}
                            selectedDay={selectedDay}
                            onDaySelect={handleDaySelect}
                            isOpen={isOpenCalendar}
                            onClose={toggleCalendar}
                        />
                    </div>
                </span>
            </div>
            <div className="flex flex-row gap-4">
                <Visualization salesData={salesDataForMonth} daysInMonth={currentMonthInfo.daysInMonth}/>
                <div className="flex flex-row gap-8">
                    <CircularCategoryChart title="Jewelry Sales" data={jewelryData}/>
                    <CircularCategoryChart title="Accessories Sales" data={accessoriesData}/>
                </div>
            </div>
        </div>
    );
};

export default Graphic;