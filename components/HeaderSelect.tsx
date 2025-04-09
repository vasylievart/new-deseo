"use client";

import { ChevronDown } from "lucide-react";
import React, { useState, useRef } from "react";
import DropdownItem from "@/components/DropdownItem";
import useOutsideClick from "@/hooks/useOutsideClickClose";

type SubOption = { label: string; path: string };
type OptionType = { label: string; subOptions?: SubOption[] } | { label: string; path: string };

interface CustomSelectorProps {
    title: string;
    options: OptionType[];
}

const HeaderSelect: React.FC<CustomSelectorProps> = ({ title, options }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const selectRef = useRef<HTMLDivElement>(null);

    useOutsideClick(selectRef, () => {
        setIsOpen(false);
        setOpenDropdown(null);
    });

    return (
        <div className="relative w-auto h-84 px-8" ref={selectRef}>
            {/* Select Box */}
            <div
                className="relative text-[14px] bg-text_beige text-text_green py-2 cursor-pointer border border-transparent border-none rounded-b-none flex items-start"
                onClick={() => setIsOpen(!isOpen)}
            >
                {title}
                <ChevronDown className="w-5 h-5 stroke-current stroke-2 ml-2" />
            </div>

            {/* Dropdown */}
            {isOpen && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-text_beige shadow-lg border border-none z-50">
                    {options.map((option, index) => (
                        <DropdownItem
                            key={index}
                            option={option}
                            openDropdown={openDropdown}
                            setOpenDropdown={setOpenDropdown}
                            setIsOpen={setIsOpen}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default HeaderSelect;
