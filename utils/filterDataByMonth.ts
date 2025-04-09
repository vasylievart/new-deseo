import {MetricDataPoint} from "@/utils/LineMetricChart";


interface FilteredData {
    [month: string]: MetricDataPoint[];
}

const filterDataByMonth = (
    data: MetricDataPoint[],
    year1: number,
    month1: number,
    year2: number,
    month2: number
): FilteredData => {
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const filtered: FilteredData = {};

    const startDate1 = new Date(year1, month1 - 1, 1);
    const endDate1 = new Date(year1, month1, 0); // Day 0 of the next month gives the last day of the current month
    const monthName1 = monthNames[month1 - 1];

    const startDate2 = new Date(year2, month2 - 1, 1);
    const endDate2 = new Date(year2, month2, 0);
    const monthName2 = monthNames[month2 - 1];

    filtered[monthName1] = data.filter(item => {
        const itemDate = new Date(item.date);
        return itemDate >= startDate1 && itemDate <= endDate1;
    });

    filtered[monthName2] = data.filter(item => {
        const itemDate = new Date(item.date);
        return itemDate >= startDate2 && itemDate <= endDate2;
    });

    return filtered;
};

export default filterDataByMonth;