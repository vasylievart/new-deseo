"use client";

import {useState,  useRef, useEffect} from 'react';
import {ArrowDownUp} from "lucide-react";


interface CustomSelectProps {
    options: string[];
    defaultValue?: string;
    value?: string;
    onChange?: (value: string) => void;
}


const SortSelect = ({options, defaultValue, value, onChange} : CustomSelectProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(value || defaultValue);
    const selectRef = useRef<HTMLDivElement>(null);

    const handleSelect = (option: string) => {
        setSelected(option);
        setIsOpen(false);
        if (onChange) {
            onChange(option);
        }
    };
    useEffect(() => {
        const handleClickOutside = (event:MouseEvent) => {
            if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <div className="relative w-[260px] h-[24px] text-[14px] bg-text_beige text-text_green flex items-center" ref={selectRef}>
            <div className={`relative cursor-pointer flex ${
                isOpen ? "select-auto" : ""}`}
                 onClick={() => setIsOpen(!isOpen)}
            >
                <span
                    className={`w-[72px] h-6 text-[14] font-semibold flex flex-row items-center justify-between mr-2 ${
                        isOpen ? "border-none" : ""}`}
                ><ArrowDownUp width={14} height={14}/> Sort By
                </span>
                {selected}

            </div>
            {isOpen && (
                <div className="absolute left-0 right-0 top-full text-[14px] bg-text_beige z-50 shadow-md">
                    {options.map((option, index) => (
                        <div
                            key={index}
                            className="px-4 py-2 cursor-pointer hover:bg-text_green hover:text-text_beige"
                            onClick={() => handleSelect(option)}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SortSelect;