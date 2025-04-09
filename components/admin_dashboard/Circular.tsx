import React, { useState } from 'react';

interface CategoryData {
    name: string;
    percentage: number;
    quantity: number;
    color: string;
}

interface CircularCategoryChartProps {
    title: string;
    data: CategoryData[];
    radius?: number;
    innerRadius?: number;
}

const CircularCategoryChart: React.FC<CircularCategoryChartProps> = ({
                                                                         title,
                                                                         data,
                                                                         radius = 80,
                                                                         innerRadius = 0,
                                                                     }) => {
    const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
    const centerX = radius;
    const centerY = radius;
    const totalPercentage = data.reduce((sum, category) => sum + category.percentage, 0);

    if (Math.abs(totalPercentage - 100) > 0.01) {
        console.warn(`Total percentage is not 100%: ${totalPercentage}%`);
    }

    let cumulativePercentage = 0;

    const getPath = (startAngle: number, endAngle: number, outerRadius: number, innerRadius: number) => {
        const startXOuter = centerX + outerRadius * Math.cos(startAngle * Math.PI / 180);
        const startYOuter = centerY + outerRadius * Math.sin(startAngle * Math.PI / 180);
        const endXOuter = centerX + outerRadius * Math.cos(endAngle * Math.PI / 180);
        const endYOuter = centerY + outerRadius * Math.sin(endAngle * Math.PI / 180);

        const startXInner = centerX + innerRadius * Math.cos(startAngle * Math.PI / 180);
        const startYInner = centerY + innerRadius * Math.sin(startAngle * Math.PI / 180);
        const endXInner = centerX + innerRadius * Math.cos(endAngle * Math.PI / 180);
        const endYInner = centerY + innerRadius * Math.sin(endAngle * Math.PI / 180);

        const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

        const path = [
            `M ${startXOuter} ${startYOuter}`,
            `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endXOuter} ${endYOuter}`,
            `L ${endXInner} ${endYInner}`,
            `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${startXInner} ${startYInner}`,
            'Z',
        ].join(' ');

        return path;
    };

    return (
        <div className="flex flex-col items-center">
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <svg width={radius * 2} height={radius * 2}>
                {data.map((category) => {
                    const startAngle = cumulativePercentage * 3.6;
                    cumulativePercentage += category.percentage;
                    const endAngle = cumulativePercentage * 3.6;
                    const path = getPath(startAngle, endAngle, radius, innerRadius);

                    return (
                        <path
                            key={category.name}
                            d={path}
                            fill={category.color}
                            stroke="white"
                            strokeWidth={1}
                            onMouseEnter={() => setHoveredSegment(category.name)}
                            onMouseLeave={() => setHoveredSegment(null)}
                            style={{ cursor: 'pointer' }}
                        />
                    );
                })}
            </svg>

            {hoveredSegment && (
                <div className="mt-4 text-sm text-gray-700">
                    {data
                        .filter((cat) => cat.name === hoveredSegment)
                        .map((cat) => (
                            <div key={cat.name}>
                                {cat.name}: {cat.percentage}% : {cat.quantity} items
                            </div>
                        ))}
                </div>
            )}

            <div className="mt-4 flex flex-wrap justify-center gap-2">
                {data.map((category) => (
                    <div key={category.name} className="flex items-center text-xs">
                        <div className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: category.color }}></div>
                        <span>{category.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CircularCategoryChart;