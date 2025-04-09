import React, { useState } from 'react';

interface SalesData {
    [day: number]: number;
}

interface VisualizationProps {
    salesData: SalesData;
    daysInMonth: number;
}

const Visualization: React.FC<VisualizationProps> = ({ salesData, daysInMonth }) => {
    const amountIncrements = Array.from({ length: 21 }, (_, i) => i * 50);
    const graphHeight = 300;
    const graphWidth = 500;
    const verticalAxisWidth = 40;
    const barWidth = (graphWidth - verticalAxisWidth) / daysInMonth;

    const [hoveredDay, setHoveredDay] = useState<number | null>(null);

    const handleMouseEnter = (day: number) => {
        setHoveredDay(day);
    };

    const handleMouseLeave = () => {
        setHoveredDay(null);
    };

    return (
        <div className="w-[600px] h-[380px] border-l-2 border-text_green border-b-2 relative flex flex-col justify-end mb-4">
            <div className="absolute left-0 h-full w-[40px] flex flex-col justify-between text-[10px] text-text_green mb-4 pr-2">
                {amountIncrements.map((amount) => (
                    <div key={amount} style={{ bottom: `${(amount / 1000) * graphHeight}px`, position: 'absolute', left: 0 }}>
                        {amount}€
                    </div>
                ))}
            </div>

            <div className="flex items-end pl-[45px] bottom-1 relative" style={{ width: `${graphWidth - verticalAxisWidth}px`, height: `${graphHeight}px` }}>
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                    const salesForDay = salesData[day] || 0;
                    const barHeight = (salesForDay / 1000) * graphHeight;
                    const isHovered = hoveredDay === day;

                    return (
                        <div
                            key={day}
                            className="flex flex-col items-center justify-end relative" // Added relative positioning
                            style={{ width: `${barWidth}px`, marginRight: `${barWidth * 0.2}px` }}
                            onMouseEnter={() => handleMouseEnter(day)}
                            onMouseLeave={handleMouseLeave}
                        >
                            {isHovered && (
                                <div
                                    className="absolute text-xs text-gray-800 -top-5 transform translate-x-[-50%] whitespace-nowrap"
                                    style={{ left: '50%' }}
                                >
                                    {salesForDay}€
                                </div>
                            )}
                            <div
                                className={`bg-text_green cursor-pointer transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-70'}`}
                                style={{
                                    height: `${Math.max(0, barHeight)}px`,
                                    width: `${barWidth * 0.6}px`,
                                    marginBottom: '5px',
                                }}
                            ></div>
                            <div className="text-[10px] text-gray-700">{day}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Visualization;