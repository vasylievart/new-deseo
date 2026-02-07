"use client";
import React, {useEffect, useRef, useState} from "react";
import {useRouter, useSearchParams} from "next/navigation";
import {Search} from "lucide-react";


interface SearchComponentProps {
    onClose: () => void;
}

const SearchComponent = ({ onClose }: SearchComponentProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [searchQuery, setSearchQuery] = useState<string>("");
    const router = useRouter();
    const searchParams = useSearchParams();


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target as Node)
            ) {
                onClose();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [onClose]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(event.target.value);
    }

    const handleSearch = () => {
        const currentParams = new URLSearchParams(searchParams.toString());
        if (searchQuery) {
            currentParams.set("searchQuery", searchQuery.toLowerCase());
        } else {
            currentParams.delete("searchQuery")
        }
        router.push(`?${currentParams.toString()}`);
        onClose();
    };
    const handleLeyDown = (event: React.KeyboardEvent) => {
        if (event.key === "Enter") {
            handleSearch();
        }
    }
    console.log(searchQuery);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div
                ref={wrapperRef}
                className="relative flex flex-row w-[910px] h-[80px] bg-text_beige opacity-80 border border-text_green shadow-lg"
            >
                <input
                    ref={inputRef}
                    className="appearance-none w-full px-4 py-2 bg-transparent outline-none"
                    placeholder={"Search..."}
                    value={searchQuery}
                    onChange={handleInputChange}
                    onKeyDown={handleLeyDown}
                />
                <button
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-text_green text-white px-4 rounded-md"
                    onClick={handleSearch}
                >
                    <Search strokeWidth={1} size={24} className="relative"/>
                </button>
            </div>
        </div>
    );
};

export default SearchComponent;
