import React, {useCallback, useState} from 'react';
import useDateSelection from '@/hooks/useDateSelection';
import CustomSelect from '@/components/CustomSelect';
import {ArrowLeftRight, ChevronDown} from 'lucide-react';
import Calendar from "@/utils/Calendar";
import {MetricDataPoint} from "@/utils/LineMetricChart";
import filterDataByMonth from "@/utils/filterDataByMonth";



const ComparativeComponent = () => {
    const [comparisonResult, setComparisonResult] = useState<{ [month: string]: MetricDataPoint[] } | null>(null);
    ;
    const currentYear = new Date().getFullYear();
    const currentMonthNumber = new Date().getMonth() + 1;


    const {
        selectedYear: fromYear,
        selectedMonthNumber: fromMonthNumber,
        selectedDay: fromDay,
        daysInSelectedMonth: fromDaysInMonth,
        isOpenCalendar: isFromCalendarOpen,
        handleYearChange: handleFromYearChange,
        handleMonthChange: handleFromMonthChange,
        handleDaySelect: handleFromDaySelect,
        toggleCalendar: toggleFromCalendar,
    } = useDateSelection(currentYear, currentMonthNumber);

    const {
        selectedYear: toYear,
        selectedMonthNumber: toMonthNumber,
        selectedDay: toDay,
        daysInSelectedMonth: toDaysInMonth,
        isOpenCalendar: isToCalendarOpen,
        handleYearChange: handleToYearChange,
        handleMonthChange: handleToMonthChange,
        handleDaySelect: handleToDaySelect,
        toggleCalendar: toggleToCalendar,
    } = useDateSelection(currentYear, currentMonthNumber);

    const yearOptions = ["2024", "2025", "2026"]; // Example year options
    const monthOptions = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const currentFromMonthName = new Date(fromYear, fromMonthNumber - 1, 1).toLocaleString("default", {month: "long"});
    const currentToMonthName = new Date(toYear, toMonthNumber - 1, 1).toLocaleString("default", {month: "long"});
    const viewsData: MetricDataPoint[] = [
        {date: '2025-03-10', value: 150},
        {date: '2025-03-11', value: 180},
        {date: '2025-03-12', value: 220},
        {date: '2025-03-13', value: 200},
        {date: '2025-03-14', value: 250},
        {date: '2025-03-15', value: 280},
        {date: '2025-03-16', value: 230},
        {date: '2025-03-20', value: 150},
        {date: '2025-03-21', value: 180},
        {date: '2025-03-22', value: 220},
        {date: '2025-03-23', value: 200},
        {date: '2025-03-24', value: 250},
        {date: '2025-03-25', value: 280},
        {date: '2025-03-26', value: 230},
        {date: '2025-04-20', value: 180},
        {date: '2025-04-21', value: 189},
        {date: '2025-04-22', value: 320},
        {date: '2025-04-23', value: 277},
        {date: '2025-04-24', value: 258},
        {date: '2025-04-25', value: 290},
        {date: '2025-04-26', value: 135},
        {date: '2025-04-10', value: 180},
        {date: '2025-04-11', value: 189},
        {date: '2025-04-12', value: 320},
        {date: '2025-04-13', value: 277},
        {date: '2025-04-14', value: 258},
        {date: '2025-04-15', value: 290},
        {date: '2025-04-16', value: 135},
    ];

    const handleCompareData = useCallback(() => {
        const filteredData = filterDataByMonth(
            viewsData,
            fromYear,
            fromMonthNumber,
            toYear,
            toMonthNumber
        );
        setComparisonResult(filteredData);
    }, [fromYear, fromMonthNumber, toYear, toMonthNumber, viewsData, setComparisonResult]);


    return (
        <div className="flex flex-row">
            <div className="flex gap-4 items-center mb-4">
                <div className="flex flex-col">
                    <h3 className="text-[18px]">From:</h3>
                    <div className="flex flex-row">
                        <span className="text-[12px]">
                            Year
                            <CustomSelect
                                options={yearOptions}
                                defaultValue={currentYear.toString()}
                                value={fromYear.toString()}
                                onChange={handleFromYearChange}
                            />
                        </span>
                        <span className="text-[12px]">
                            Month
                            <CustomSelect
                                options={monthOptions}
                                defaultValue={currentFromMonthName}
                                value={monthOptions[fromMonthNumber - 1]}
                                onChange={handleFromMonthChange}
                            />
                        </span>
                        <span className="text-[12px]">
                            Day
                            <div className="relative">
                                <div
                                    className="w-[89.6px] h-[29.25px] relative mb-[6px] cursor-pointer border border-transparent border-none rounded-b-none flex items-center justify-center bg-text_beige text-text_green text-[14px]"
                                    onClick={toggleFromCalendar}
                                >
                                    {fromDay ? fromDay : "Day"}
                                    <ChevronDown className="absolute w-[16px] h-[18px] stroke-current stroke-2 ml-10"/>
                                </div>
                                <Calendar
                                    year={fromYear}
                                    monthNumber={fromMonthNumber}
                                    selectedDay={fromDay}
                                    onDaySelect={handleFromDaySelect}
                                    isOpen={isFromCalendarOpen}
                                    onClose={toggleFromCalendar}
                                />
                            </div>
                        </span>
                    </div>
                    <div className="text-[12px]">
                        <p>Selected Date: {fromYear}-{fromMonthNumber}-{fromDay || 'All'}</p>
                        <p>Days in Selected Month: {fromDaysInMonth}</p>
                    </div>
                </div>
            </div>
            <div className="flex gap-4 items-center mb-4">
                <div className="flex flex-col">
                    <h3 className="text-[18px]">To:</h3>
                    <div className="flex flex-row">
                        <span className="text-[12px]">
                            Year
                            <CustomSelect
                                options={yearOptions}
                                defaultValue={currentYear.toString()}
                                value={toYear.toString()}
                                onChange={handleToYearChange}
                            />
                        </span>
                        <span className="text-[12px]">
                            Month
                            <CustomSelect
                                options={monthOptions}
                                defaultValue={currentToMonthName}
                                value={monthOptions[toMonthNumber - 1]}
                                onChange={handleToMonthChange}
                            />
                        </span>
                        <span className="text-[12px]">
                            Day
                            <div className="relative">
                                <div
                                    className="w-[89.6px] h-[29.25px] relative mb-[6px] cursor-pointer border border-transparent border-none rounded-b-none flex items-center justify-center bg-text_beige text-text_green text-[14px]"
                                    onClick={toggleToCalendar}
                                >
                                    {toDay ? toDay : "Day"}
                                    <ChevronDown className="absolute w-[16px] h-[18px] stroke-current stroke-2 ml-10"/>
                                </div>
                                <Calendar
                                    year={fromYear}
                                    monthNumber={toMonthNumber}
                                    selectedDay={toDay}
                                    onDaySelect={handleToDaySelect}
                                    isOpen={isToCalendarOpen}
                                    onClose={toggleToCalendar}
                                />
                            </div>
                        </span>
                    </div>
                    <div className="text-[12px]">
                        <p>Days in Selected Month: {toDaysInMonth}</p>
                        <p>Selected Date: {toYear}-{toMonthNumber}-{toDay || 'All'}</p>
                    </div>
                </div>
                <button
                    className="main_button"
                    onClick={handleCompareData}
                >
                    Compare
                    <ArrowLeftRight className="ml-2"/>
                </button>
                {comparisonResult && (
                    <div className="mt-8">
                        <h3 className="text-lg font-semibold">Comparison Results</h3>
                        <div className="flex gap-4">
                            {Object.keys(comparisonResult).map(monthName => {
                                const monthlyData = comparisonResult[monthName];
                                const totalViews = monthlyData.reduce((sum, item) => sum + item.value, 0);

                                return (
                                    <div key={monthName} className="relative overflow-visible">
                                        <h4 className="text-md font-semibold">{monthName} Views</h4>
                                        <div style={{maxHeight: '150px', overflowY: 'auto'}}
                                             className="flex flex-col p-2 bg-text_beige">
                                            {monthlyData.length > 0 ? (
                                                <ul>
                                                    {monthlyData.map(item => (
                                                        <li key={item.date}>{item.date}: {item.value}</li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <p className="text-sm text-gray-500">No data for {monthName}</p>
                                            )}
                                        </div>
                                        <p className="font-semibold text-sm mt-2">Total Views: {totalViews}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ComparativeComponent;