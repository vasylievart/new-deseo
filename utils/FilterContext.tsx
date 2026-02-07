"use client";

import React, {createContext, useContext, useEffect, useState} from "react";
import {useRouter, useSearchParams} from "next/navigation";

type FilterContextType = {
    minPrice: number;
    maxPrice: number;
    selectedMaterials: string[];
    selectedSizes: number[];
    selectedColors: string[];
    outlet: boolean;
    setMinPrice: (price: number) => void;
    setMaxPrice: (price: number) => void;
    setSelectedMaterials: (materials: string[]) => void;
    setSelectedColors: (colors: string[]) => void;
    setSelectedSizes: (sizes: number[]) => void;
    setOutlet: (outlet: boolean) => void;
    updateSearchParams: (newParams: Record<string, string | undefined>) => void;
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [minPrice, setMinPrice] = useState<number>(Number(searchParams.get("minPrice")) || 0);
    const [maxPrice, setMaxPrice] = useState<number>(Number(searchParams.get("maxPrice")) || 100);
    const [selectedMaterials, setSelectedMaterials] = useState<string[]>(searchParams.get("materials")?.split(",") || []);
    const [selectedColors, setSelectedColors] = useState<string[]>(searchParams.get("colors")?.split(",") || []);
    const [selectedSizes, setSelectedSizes] = useState<number[]>(searchParams.get("sizes")?.split(",").map(Number).filter(Boolean) || []);
    const [outlet, setOutlet] = useState<boolean>(searchParams.get("outlet") === "true" || false);

    const updateSearchParams = (newParams: Record<string, string |undefined>) => {
        const currentParams = new URLSearchParams(searchParams.toString());
        for (const key in newParams) {
            if (newParams[key] !== undefined && newParams[key] !== "") {
                currentParams.set(key, newParams[key]);
            } else {
                currentParams.delete(key);
            }
        }
        router.push(`?${currentParams.toString()}`);
    }

    useEffect(() => {
        setMinPrice(Number(searchParams.get("minPrice")) || 0);
        setMaxPrice(Number(searchParams.get("maxPrice")) || 100);
        setSelectedMaterials(searchParams.get("materials")?.split(",") || []);
        setSelectedColors(searchParams.get("colors")?.split(",") || []);
        setSelectedSizes(searchParams.get("sizes")?.split(",").map(Number).filter(Boolean) || []);
        setOutlet(searchParams.get("outlet") === "true" || false);
    }, [searchParams]);

    return (
        <FilterContext.Provider
            value={{
                minPrice,
                maxPrice,
                selectedMaterials,
                selectedColors,
                selectedSizes,
                outlet,
                setMinPrice,
                setMaxPrice,
                setSelectedMaterials,
                setSelectedColors,
                setSelectedSizes: (sizes: number[]) => {
                    setSelectedSizes(sizes);
                    updateSearchParams({sizes: sizes.map(String).join(",") || undefined})
                },
                setOutlet: (outlet: boolean) => {
                    setOutlet(outlet);
                    updateSearchParams({outlet: outlet ? "true" : undefined});
                },
                updateSearchParams,
            }}
        >
            {children}
        </FilterContext.Provider>
    );
};

export const useFilter = (): FilterContextType => {
    const context = useContext(FilterContext);
    if (!context) {
        throw new Error("useFilter must be used within a FilterProvider");
    }
    return context;
};

