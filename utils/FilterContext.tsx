"use client";

import React, { createContext, useContext, useState } from "react";

type FilterContextType = {
    minPrice: number;
    maxPrice: number;
    selectedMaterials: string[];
    selectedSizes: number[];
    setMinPrice: (price: number) => void;
    setMaxPrice: (price: number) => void;
    setSelectedMaterials: (materials: string[]) => void;
    setSelectedSizes: (sizes: number[]) => void;
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [minPrice, setMinPrice] = useState<number>(0);
    const [maxPrice, setMaxPrice] = useState<number>(50);
    const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<number[]>([]);

    return (
        <FilterContext.Provider
            value={{
                minPrice,
                maxPrice,
                selectedMaterials,
                selectedSizes,
                setMinPrice,
                setMaxPrice,
                setSelectedMaterials,
                setSelectedSizes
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
