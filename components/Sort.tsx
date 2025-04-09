"use client";

import React, { useState } from "react";
import SortSelect from "@/components/SortSelect";

type SortProps = {
    onSortChange: (sortType: string) => void;
};

const Sort: React.FC<SortProps> = ({ onSortChange }) => {
    const [sortOption, setSortOption] = useState("");

    const handleSortChange = (selectedSort: string) => {
        setSortOption(selectedSort);

        const sortMap: {[key: string]: string} = {
            "Oldest → Newest": "oldest",
            "Newest → Oldest": "newest",
            "Cheapest → Expensive": "cheapest",
            "Expensive → Cheapest": "expensive",
        };

        onSortChange(sortMap[selectedSort] || "");
    };

    return (
        <div className="flex flex-row items-center space-x-2">
            <SortSelect
                options={[
                    "Oldest → Newest",
                    "Newest → Oldest",
                    "Cheapest → Expensive",
                    "Expensive → Cheapest"
                ]}
                value={sortOption}
                onChange={handleSortChange}
            />
        </div>
    );
};

export default Sort;
