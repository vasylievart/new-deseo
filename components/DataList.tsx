import React from "react";

interface DataListProps {
    data: { date: string; value: number }[];
    monthName: string;
}

const DataList: React.FC<DataListProps> = ({ data, monthName }) => {
    const totalValue = data.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="relative overflow-visible">
            <h4 className="text-md font-semibold">{monthName} Data</h4>
            <div className="max-h-[150px] overflow-y-auto flex flex-col p-2 bg-text_beige">
                {data.length > 0 ? (
                    <ul>
                        {data.map((item) => (
                            <li key={item.date}>{item.date}: {item.value}</li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-gray-500">No data for {monthName}</p>
                )}
            </div>
            <p className="font-semibold text-sm mt-2">Total: {totalValue}</p>
        </div>
    );
};

export default DataList;
