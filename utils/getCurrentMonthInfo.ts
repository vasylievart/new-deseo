export default function getCurrentMonthInfo(): { monthName: string; daysInMonth: number; monthNumber: number } {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];


    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return {
        monthName: monthNames[month],
        daysInMonth: daysInMonth,
        monthNumber: month + 1,
    };
}