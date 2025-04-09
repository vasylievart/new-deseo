"use client";

import {useState,  useRef, useEffect} from 'react';
import {ChevronDown} from "lucide-react";

interface CustomSelectProps {
    options: string[];
    defaultValue?: string;
    value?: string;
    onChange?: (value: string) => void;
    className?: string;
}



const CustomSelect = ({options, defaultValue = "ES", value, onChange, className} : CustomSelectProps) => {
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
        <div className="w-[108px] h-[29.25px] relative mb-[6px]" ref={selectRef}>
            <div className={`relative text-[14px] bg-text_beige text-text_green px-2 cursor-pointer border border-transparent border-none rounded-b-none flex items-start ${
                isOpen ? "select-auto" : ""}`}
                 onClick={() => setIsOpen(!isOpen)}
            >
                {selected}
                <span>
                    <ChevronDown  className="absolute w-[16px] h-[18px] stroke-current stroke-2 ml-10"/>
                </span>
                <span
                    className={`absolute top-3.5 right-2 border-[6px] border-transparent ${
                        isOpen ? "border-none" : ""}`}
                >
                </span>
            </div>
            {isOpen && (
                <div className="absolute left-0 right-0 top-full text-[14px] bg-text_beige   z-50 shadow-md">
                    {options.map((option, index) => (
                        <div
                          key={index}
                          className={`px-4 py-2 cursor-pointer hover:bg-text_green hover:text-text_beige ${className}`}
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

export default CustomSelect;