"use client";

import {useState,  useRef, useEffect} from 'react';
import {ChevronDown} from "lucide-react";
import {useRouter} from "next/navigation";

interface CustomSelectProps {
    options: { label: string; path: string }[];
    defaultValue?: string;
}



const AboutUs = ({options, defaultValue = "About Us"} : CustomSelectProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef<HTMLDivElement>(null);
    const router = useRouter()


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
        <div className="w-auto h-84 px-8 relative" ref={selectRef}>
            <div className={`relative text-[14px] bg-text_beige text-text_green py-2 cursor-pointer border border-transparent border-none rounded-b-none flex items-start ${
                isOpen ? "select-auto" : ""}`}
                 onClick={() => setIsOpen(!isOpen)}
            >
                {defaultValue} <span> <ChevronDown  className="w-5 h-5 stroke-current stroke-2 ml-2"/></span>
                <span
                    className={`absolute top-3.5 right-2 border-[6px] border-transparent ${
                        isOpen ? "border-none" : ""}`}

                >
                </span>
            </div>
            {isOpen && (
                <div className="absolute left-0 right-0 top-full text-[14px] bg-text_beige z-50 shadow-md">
                    {options.map((option, index) => (
                        <div
                            key={index}
                            className="px-4 py-2 cursor-pointer hover:bg-text_green hover:text-text_beige"
                            onClick={() => {
                                router.push(option.path);
                                setIsOpen(false);
                            }}
                        >
                            {option.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AboutUs;