"use client";

import React, { useState, useEffect } from "react";

interface Props {
    className?: string;
    initialQuantity?: number;
    onQuantityChange?: (newQuantity: number) => void; // Callback to inform parent
}

const Counter: React.FC<Props> = ({ className = "", initialQuantity = 1, onQuantityChange }) => {
    const [count, setCount] = useState(initialQuantity);

    useEffect(() => {
        onQuantityChange(count); // Inform parent when count changes
    }, [count, onQuantityChange]);

    const decrement = () => {
        if (count > 1) {
            setCount(count - 1);
        }
        // Optionally handle minimum quantity (e.g., disabling the button)
    };

    const increment = () => {
        setCount(count + 1);
    };

    return (
        <div className={`flex items-center border border-text_green opacity-80 p-1 ${className}`}>
            <button
                onClick={decrement}
                className="w-4 h-4 flex items-center justify-center text-[10px]"
            >
                -
            </button>
            <p className="flex items-center w-6 text-center text-[10px] pt-0.5">{count}</p>
            <button
                onClick={increment}
                className="w-4 h-4 flex items-center justify-center text-[10px]"
            >
                +
            </button>
        </div>
    );
};

export default Counter;

