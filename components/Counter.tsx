"use client";

import React, {useEffect, useState} from "react";


interface Props {
    className?: string;
    initialQuantity: number;
    onChange?: (newQuantity: number) => void;
}

const Counter: React.FC<Props> = ({
                                      className = "",
                                      initialQuantity = 1,
                                      onChange}) => {
    const [count, setCount] = useState(initialQuantity);
    
    useEffect(() => {
        setCount(initialQuantity)
    }, [initialQuantity]);


    const changeQuantity = (delta: number) => {
        const newCount = Math.max(1, count + delta);
        setCount(newCount);
        onChange?.(newCount);
    };

    return (
        <div className={`flex items-center border border-text_green opacity-80 p-1 ${className}`}>
            <button
                onClick={() => changeQuantity(-1)}
                className="w-4 h-4 flex items-center justify-center text-[10px]"
            >
                -
            </button>
            <p className="flex items-center justify-center w-6 text-center text-[10px] pt-0.5">{count}</p>
            <button
                onClick={() => changeQuantity(1)}
                className="w-4 h-4 flex items-center justify-center text-[10px]"
            >
                +
            </button>
        </div>
    );
};

export default Counter;

