import React, {useState} from 'react';
import {useFilter} from "@/utils/FilterContext";
import {Filter} from "lucide-react";
import PriceRangeSlider from "@/components/PriceRangeSlider";
import Checkbox from "@/components/Checkbox";

const FilterSidebar: React.FC = () => {
    const {minPrice, maxPrice, setMinPrice, setMaxPrice, selectedMaterials, setSelectedMaterials, selectedSizes, setSelectedSizes} = useFilter();
    const [isOpen, setIsOpen] = useState<boolean>(false);



    const materials = ["beads", "river pearls"];
    const sizes = [16,17,18,19];

    const handleMaterialChange = (material:string) => {
        setSelectedMaterials(
            selectedMaterials.includes(material)
              ? selectedMaterials.filter((m) => m !== material)
              : [...selectedMaterials, material]
        );
    };

    const handleSizeChange = (size:number) => {
        setSelectedSizes(
            selectedSizes.includes(size)
                ? selectedSizes.filter((s) => s !== size)
                : [...selectedSizes, size]
        );
    };

    return (
        <div className="relative flex flex-row w-[160px] h-6 justify-end">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="absolute flex items-center justify-between w-[72px] bg-text_beige transition"
                aria-expanded={isOpen}
            >
                <span className="text-[14px] font-semibold flex flex-row">Filters<Filter width={16} height={16} className="stroke-2"/></span>
            </button>

            {/* Filter Panel (Conditional Render) */}
            {isOpen && (
                <div className="absolute w-[240px] p-4 shadow-md bg-text_beige mt-8 z-10">
                    <h2 className="text-[14px] font-bold mb-2">Filters</h2>
                    <PriceRangeSlider min={0} max={50} priceValues={[0,50]} onChange={(value) => {setMinPrice(value[0]); setMaxPrice(value[1]);}}/>

                    {/* Materials Filter */}
                    <label className="block text-[12px] font-medium">Materials</label>
                    <div className="max-h-[150px] text-[12px] overflow-y-auto">
                        {materials.map((material) => (
                            <div key={material} className="flex space-x-2">
                                <Checkbox
                                    label={material}
                                    checked={selectedMaterials.includes(material)}
                                    onChange={() => handleMaterialChange(material)}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Sizes Filter */}
                    <label className="block text-[12px] font-medium mt-3">Sizes</label>
                    <div className="max-h-[150px] text-[12px] overflow-y-auto flex flex-row justify-between">
                        {sizes.map((size) => (
                            <div key={size} className="flex space-x-2">
                                <Checkbox
                                    label={size.toString()}
                                    checked={selectedSizes.includes(size)}
                                    onChange={() => handleSizeChange(size)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};


export default FilterSidebar;