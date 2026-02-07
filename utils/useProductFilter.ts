import { useMemo } from "react";
import { Category, Color, Material, Size } from "@prisma/client";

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

type ProductType = {
    id: number;
    name: string;
    image: string;
    backgroundImage: string;
    isOnSale: boolean;
    category: Category[];
    items: ProductItem[];
    createdAt: Date;
};

interface FilterOptions {
    minPrice: number;
    maxPrice: number;
    selectedMaterials: string[];
    selectedSizes: number[];
    selectedColors: string[];
    outlet: boolean;
    sortType: string;
    searchQuery?: string;
}

const useProductFilters = (products: ProductType[], filterOptions: FilterOptions) => {
    const {
        minPrice,
        maxPrice,
        selectedMaterials,
        selectedSizes,
        selectedColors,
        outlet,
        sortType,
        searchQuery,
    } = filterOptions;
    console.log("Filer option in hook:", filterOptions);
    console.log("Hook income data:", products);
    console.log("Search query in hook?", searchQuery);

    const filtered = useMemo(() => {
        // 1. Filter products based on the searchQuery
        const searchedProducts = products.filter(product => {
            return !searchQuery ||
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (product.category && product.category.name.toLowerCase() === searchQuery.toLowerCase()) ||
                product.items.some(item =>
                    item.materials.some(m => m.material.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
                    item.colors.some(c => c.color.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
                    item.sizes.some(s => String(s.size.value).toLowerCase().includes(searchQuery.toLowerCase()))
                );
        });

        return searchedProducts.filter(product => {
            const matchesPrice = product.items.some(item => {
                const price = outlet ? item.salePrice / 100 : item.price / 100;
                return price >= minPrice && price <= maxPrice;
            });

            const matchesMaterials = selectedMaterials.length === 0 ||
                product.items.some(item => item.materials.some(m => selectedMaterials.includes(m.material.name)));

            const matchesSizes = selectedSizes.length === 0 ||
                product.items.some(item => item.sizes.some(s => selectedSizes.includes(s.size.value)));

            const matchesColors = selectedColors.length === 0 ||
                product.items.some(item => item.colors.some(c => selectedColors.includes(c.color.name)));

            const matchesOutlet = !outlet || product.isOnSale;

            return matchesPrice && matchesMaterials && matchesSizes && matchesColors && matchesOutlet;
        });
    }, [products, searchQuery, minPrice, maxPrice, selectedMaterials, selectedSizes, selectedColors, outlet]);

    const sorted = useMemo(() => {
        const sorted = [...filtered];

        switch (sortType) {
            case "oldest":
                sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
                break;
            case "newest":
                sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                break;
            case "cheapest":
                sorted.sort((a, b) => {
                    const priceA = Math.min(...a.items.map(item => outlet ? item.salePrice : item.price));
                    const priceB = Math.min(...b.items.map(item => outlet ? item.salePrice : item.price));
                    return priceA - priceB;
                });
                break;
            case "expensive":
                sorted.sort((a, b) => {
                    const priceA = Math.max(...a.items.map(item => outlet ? item.salePrice : item.price));
                    const priceB = Math.max(...b.items.map(item => outlet ? item.salePrice : item.price));
                    return priceB - priceA;
                });
                break;
        }

        return sorted;
    }, [filtered, sortType, outlet]);

    return sorted;
};

export default useProductFilters;

