export default function getMonthInfo(year: number, monthNumber: number): { monthName: string; daysInMonth: number; monthNumber: number } | null {
    if (monthNumber < 1 || monthNumber > 12) {
        console.error("Invalid month number.");
        return null;
    }

    const monthIndex = monthNumber - 1;
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    return {
        monthName: monthNames[monthIndex],
        daysInMonth: daysInMonth,
        monthNumber: monthNumber,
    };
}