"use client";

import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

type SubOption = { label: string; path: string };
type OptionType = { label: string; subOptions?: SubOption[] } | { label: string; path: string };

interface DropdownItemProps {
    option: OptionType;
    openDropdown: string | null;
    setOpenDropdown: React.Dispatch<React.SetStateAction<string | null>>;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const DropdownItem: React.FC<DropdownItemProps> = ({ option, openDropdown, setOpenDropdown, setIsOpen }) => {
    const router = useRouter();
    const isSubMenuOpen = openDropdown === option.label;

    return (
        <div className="relative">
            {/* If the option has sub-options */}
            {"subOptions" in option && option.subOptions ? (
                <div
                    className="flex justify-between text-[14px] items-center p-3 cursor-pointer hover:bg-text_green hover:text-text_beige"
                    onClick={() => setOpenDropdown(isSubMenuOpen ? null : option.label)}
                >
                    {option.label}
                    <ChevronRight className="w-4 h-4 stroke-current stroke-2 ml-2" />
                </div>
            ) : (
                // Regular option that navigates
                "path" in option && (
                    <div
                        className="p-3 text-[14px] cursor-pointer hover:bg-text_green hover:text-text_beige"
                        onClick={() => {
                            router.push(option.path);
                            setIsOpen(false);
                        }}
                    >
                        {option.label}
                    </div>
                )
            )}

            {/* Sub-options dropdown */}
            {"subOptions" in option && option.subOptions && isSubMenuOpen && (
                <div className="absolute text-[14px] left-full top-0 bg-text_beige shadow-md border border-none w-40 h-auto z-50">
                    {option.subOptions.map((subOption, subIndex) => (
                        <div
                            key={subIndex}
                            className="p-3 cursor-pointer hover:bg-text_green hover:text-text_beige"
                            onClick={() => {
                                router.push(subOption.path);
                                setIsOpen(false);
                                setOpenDropdown(null);
                            }}
                        >
                            {subOption.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DropdownItem;
