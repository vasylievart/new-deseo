import React, { useCallback, useState } from "react";
import useDateSelection from "@/hooks/useDateSelection";
import DataList from "@/components/DataList";
import { ArrowLeftRight } from "lucide-react";
import filterDataByMonth from "@/utils/filterDataByMonth";
import DateSelector from "@/components/DateSelector";

interface MetricDataPoint {
    date: string;
    value: number;
}

interface ComparativeComponentProps {
    data: MetricDataPoint[];
    dataLabel?: string;
}

const ComparativeComponent: React.FC<ComparativeComponentProps> = ({ data, dataLabel = "Views" }) => {
    const currentYear = new Date().getFullYear();
    const currentMonthNumber = new Date().getMonth() + 1;

    const yearOptions = ["2024", "2025", "2026"];
    const monthOptions = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const fromDateSelection = useDateSelection(currentYear, currentMonthNumber);
    const toDateSelection = useDateSelection(currentYear, currentMonthNumber);

    const [comparisonResult, setComparisonResult] = useState<{ [month: string]: MetricDataPoint[] } | null>(null);

    const handleCompareData = useCallback(() => {
        const filteredData = filterDataByMonth(
            data,
            fromDateSelection.selectedYear,
            fromDateSelection.selectedMonthNumber,
            toDateSelection.selectedYear,
            toDateSelection.selectedMonthNumber
        );
        setComparisonResult(filteredData);
    }, [data, fromDateSelection, toDateSelection]);

    return (
        <div className="flex flex-row gap-4">
            <DateSelector
                year={fromDateSelection.selectedYear}
                monthNumber={fromDateSelection.selectedMonthNumber}
                day={fromDateSelection.selectedDay}
                daysInMonth={fromDateSelection.daysInSelectedMonth}
                isOpen={fromDateSelection.isOpenCalendar}
                onYearChange={fromDateSelection.handleYearChange}
                onMonthChange={fromDateSelection.handleMonthChange}
                onDaySelect={fromDateSelection.handleDaySelect}
                toggleCalendar={fromDateSelection.toggleCalendar}
                title="From"
                yearOptions={yearOptions}
                monthOptions={monthOptions}
            />
            <div className="flex flex-col gap-4">
                <DateSelector
                    year={toDateSelection.selectedYear}
                    monthNumber={toDateSelection.selectedMonthNumber}
                    day={toDateSelection.selectedDay}
                    daysInMonth={toDateSelection.daysInSelectedMonth}
                    isOpen={toDateSelection.isOpenCalendar}
                    onYearChange={toDateSelection.handleYearChange}
                    onMonthChange={toDateSelection.handleMonthChange}
                    onDaySelect={toDateSelection.handleDaySelect}
                    toggleCalendar={toDateSelection.toggleCalendar}
                    title="To"
                    yearOptions={yearOptions}
                    monthOptions={monthOptions}
                />
                <div className="w-[100px] h-[60px]">
                    <button className="main_button" onClick={handleCompareData}>
                        Compare <ArrowLeftRight className="ml-2"/>
                    </button>
                </div>
            </div>



            {comparisonResult && (
                <div className="mt-8">
                    <h3 className="text-lg font-semibold">{dataLabel} Comparison</h3>
                    <div className="flex gap-4">
                        {Object.keys(comparisonResult).map((monthName) => (
                            <DataList key={monthName} monthName={monthName} data={comparisonResult[monthName]} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ComparativeComponent;

