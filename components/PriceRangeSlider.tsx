"use client";

import React, { useState } from "react";
import { Range } from "react-range";

type PriceRangeSliderProps = {
    min: number;
    max: number;
    priceValues: number[];
    onChange: (values: number[]) => void;
};

const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({ min, max, priceValues, onChange }) => {
    const [localValues, setLocalValues] = useState(priceValues);

    const handlePriceChange = (values: number[]) => {
        setLocalValues(values);
        onChange(values);
        console.log("Price shit", values);
    };

    return (
        <div>
            <label className="block text-[12px] font-medium">Price Range (€)</label>
            <div className="flex justify-between text-[12px] mb-2">
                <span>{localValues[0]}€</span>
                <span>{localValues[1]}€</span>
            </div>
            <Range
                step={1}
                min={min}
                max={max}
                values={localValues}
                onChange={handlePriceChange}
                renderTrack={({ props, children }) => (
                    <div {...props} className="relative h-1 bg-text_green bg-opacity-50 mb-2">
                        <div className="absolute left-0 top-0 h-full bg-text_green"
                             style={{
                                 width: `${((localValues[1] - localValues[0]) / (max - min)) * 100}%`,
                                 left: `${((localValues[0] - min) / (max - min)) * 100}%`
                             }}
                        />
                        {children}
                    </div>
                )}
                renderThumb={({ props }) => (
                    <div
                        {...props}
                        className="w-3 h-3 bg-text_green rounded-full shadow-md mb-2"
                        style={{
                            ...props.style,
                            transform: "translateY(-50%)",}}
                    />
                )}
            />
        </div>
    );
};

export default PriceRangeSlider;

