"use client"
import React, {useEffect, useState} from 'react';
import {useFilter} from "@/utils/FilterContext";
import {Filter} from "lucide-react";
import PriceRangeSlider from "@/components/PriceRangeSlider";
import Checkbox from "@/components/Checkbox";
import {Color, Material, Size} from "@prisma/client";


type ProductType  = {
    id: number;
    name: string;
    image: string;
    backgroundImage: string;
    isOnSale: boolean;
    items: ProductItem[];
}

type ProductItem = {
    sizes: {
        available: boolean;
        sizeId: number;
        itemId: number;
        size: Size
    }[];
    materials: {
        available: boolean;
        materialId: number;
        itemId: number;
        material: Material;
    }[];
    colors: {
        available: boolean;
        colorId: number;
        itemId: number;
        color: Color;
    }[];
    price: number;
    salePrice: number;
}

interface ProductProps {
    products: ProductType[];
}



const FilterSidebar: React.FC<ProductProps> = ({products}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const {
        minPrice: minPriceCtx,
        maxPrice: maxPriceCtx,
        selectedMaterials: selectedMaterialsCtx,
        selectedSizes: selectedSizesCtx,
        selectedColors: selectedColorsCtx,
        outlet: outletCtx,
        setOutlet: setOutletCtx,
        setSelectedColors: setSelectedColorsCtx,
        setMaxPrice: setMaxPriceCtx,
        setSelectedMaterials: setSelectedMaterialsCtx,
        setSelectedSizes: setSelectedSizesCtx,
        updateSearchParams,
    } = useFilter();

    const [minPriceLocal, setMinPriceLocal] = useState<number>(minPriceCtx);
    const [maxPriceLocal, setMaxPriceLocal] = useState<number>(maxPriceCtx);
    const [selectedMaterialsLocal, setSelectedMaterialsLocal] = useState<string[]>(selectedMaterialsCtx);
    const [selectedSizesLocal, setSelectedSizesLocal] = useState<number[]>(selectedSizesCtx);
    const [selectedColorsLocal, setSelectedColorsLocal] = useState<string[]>(selectedColorsCtx);
    const [outletLocal, setOutletLocal] = useState<boolean>(outletCtx);

    useEffect(() => {
        setMinPriceLocal(minPriceCtx);
        setMaxPriceLocal(maxPriceCtx);
        setSelectedMaterialsLocal(selectedMaterialsCtx);
        setSelectedSizesLocal(selectedSizesCtx);
        setSelectedColorsLocal(selectedColorsCtx);
        setOutletLocal(outletCtx);
    }, [minPriceCtx, maxPriceCtx, selectedMaterialsCtx, selectedSizesCtx, selectedColorsCtx, outletCtx]);

    const productsOnSale = outletLocal
        ? products.filter(product => product.isOnSale)
        : products;

    const allColors = products.flatMap((product) =>
        product.items.flatMap((item) =>
            item.colors.map(c => c.color.name)));
    const uniqueColors = [...new Set(allColors)];

    const allSizes = products.flatMap((product) =>
        product.items.flatMap((item) =>
            item.sizes.map(s => s.size.value)));
    const uniqueSizes = [...new Set(allSizes)].sort((a,b) => a - b);

    const allMaterials = products.flatMap((product) =>
        product.items.flatMap((item) =>
            item.materials.map(m => m.material.name)));
    const uniqueMaterials = [...new Set(allMaterials)];

    const handleMaterialChange = (material: string) => {
        const updatedMaterials = selectedMaterialsLocal.includes(material)
            ? selectedMaterialsLocal.filter((m) => m !== material)
            : [...selectedMaterialsLocal, material];
        setSelectedMaterialsLocal(updatedMaterials);
        updateSearchParams({ materials: updatedMaterials.join(',') });
    };

    const handleColorChange = (color: string) => {
        const updatedColors = selectedColorsLocal.includes(color)
            ? selectedColorsLocal.filter((c) => c !== color)
            : [...selectedColorsLocal, color];
        setSelectedColorsLocal(updatedColors);
        updateSearchParams({ colors: updatedColors.join(',') });
    };


    const handleSizeChange = (size: number) => {
        const updatedSizes = selectedSizesLocal.includes(size)
            ? selectedSizesLocal.filter((s) => s !== size)
            : [...selectedSizesLocal, size];
        setSelectedSizesLocal(updatedSizes);
        console.log("Updated size", updatedSizes);
        updateSearchParams({ sizes: updatedSizes.map(String).join(',') });
    };
    const handleIsOnSaleChange = (checked: boolean) => {
        setOutletLocal(checked);
        updateSearchParams({ outlet: checked ? 'true' : undefined });
    };

    const handlePriceChange = (value: number[]) => {
        setMinPriceLocal(value[0]);
        setMaxPriceLocal(value[1]);
        updateSearchParams({ minPrice: String(value[0]), maxPrice: String(value[1]) });
        console.log("Updated price", value);
        console.log("Min price", value);
        console.log("Max price", value);
    };

    const handleResetSettings = () => {
        setOutletLocal(false);
        setSelectedColorsLocal([]);
        setSelectedSizesLocal([]);
        setSelectedMaterialsLocal([]);
        setMaxPriceLocal(100);
        setMinPriceLocal(0);
    }

    return (
        <div className="relative flex flex-row w-[160px] h-6 justify-end">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="absolute flex items-center justify-between w-[72px] bg-text_beige transition"
                aria-expanded={isOpen}
            >
                <span className="text-[14px] font-semibold flex flex-row">Filters<Filter width={16} height={16} className="stroke-2"/></span>
            </button>

            {/* Filter Panel (Conditional Render) */}*/
            {isOpen && (
                <div className="absolute w-[240px] p-4 shadow-md bg-text_beige mt-8 z-10">
                    <h2 className="text-[14px] font-bold mb-2">Filters</h2>
                        <div className="text-[12px]">
                            <Checkbox
                                label={"Outlet"}
                                checked={outletLocal}
                                onChange={(checked) => handleIsOnSaleChange(checked)}/>
                        </div>

                    <PriceRangeSlider min={0} max={100} priceValues={[0, 100]} onChange={(value) => handlePriceChange(value)}/>

                    {/* Materials Filter */}
                    <label className="block text-[12px] font-medium">Materials</label>
                    <div className="max-h-[150px] text-[12px] overflow-y-auto">
                        {uniqueMaterials.map((material) => (
                            <div key={material} className="flex space-x-2">
                                <Checkbox
                                    label={material}
                                    checked={selectedMaterialsLocal.includes(material)}
                                    onChange={() => handleMaterialChange(material)}
                                />
                            </div>
                        ))}
                    </div>

                    <label className="block text-[12px] font-medium">Colors</label>
                    <div className="max-h-[150px] text-[12px] overflow-y-auto">
                        {uniqueColors.map((color) => (
                            <div key={color} className="flex space-x-2">
                                <Checkbox
                                    label={color}
                                    checked={selectedColorsLocal.includes(color)}
                                    onChange={() => handleColorChange(color)}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Sizes Filter */}
                    <label className="block text-[12px] font-medium mt-3">Sizes</label>
                    <div className="max-h-[150px] text-[12px] overflow-y-auto flex flex-row justify-between">
                        {uniqueSizes.map(size => (
                            <div key={size} className="flex space-x-2">
                                <Checkbox
                                    label={String(size)}
                                    checked={selectedSizesLocal.includes(size)}
                                    onChange={() => handleSizeChange(size)}
                                />
                            </div>
                        ))}
                        <button onClick={handleResetSettings}>Reset filters</button>

                    </div>
                </div>
            )}
        </div>
    );
};


export default FilterSidebar;