import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export interface MetricDataPoint {
    date: string; // e.g., "2025-03-25"
    value: number;
}

interface LineChartMetricProps {
    title: string;
    data: MetricDataPoint[];
    dataKey: string;
    unit?: string;
    color?: string;
}

const LineChartMetric: React.FC<LineChartMetricProps> = (
    {
        title,
        data,
        dataKey,
        unit = '',
        color = '#8884d8', // Default line color
    }) => {
    return (
        <div className="w-full h-64 border rounded p-4 bg-white shadow-md">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">{title}</h3>
            <ResponsiveContainer width="100%" height="80%">
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} unit={unit} />
                    <Tooltip
                        formatter={(value) => [`${value} ${unit}`, title]}
                        labelFormatter={(label) => label}
                    />
                    <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default LineChartMetric;