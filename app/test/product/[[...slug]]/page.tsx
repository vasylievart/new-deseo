"use client"

import React, { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";

import TestThumbnail from "@/components/TestThumbnail";
import Sort from "@/components/Sort";
import FilterSidebar from "@/components/FilterSidebar";
import { useFilter } from "@/utils/FilterContext";
import {Category, Collection, Color, Material, Size} from "@prisma/client";
import {getAllProducts, getProductsByCategory, getProductsByCollection, getProductsOnSale} from "@/app/action/product";




export type ProductType  = {
    id: number;
    name: string;
    image: string;
    backgroundImage: string;
    isOnSale: boolean;
    items: ProductItem[];
    category: Category;
    collection: Collection;
    createdAt: Date;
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


const Page = () => {
    const [products, setProducts] = useState<ProductType[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [primaryFilterType, setPrimaryFilterType] = useState<'all' | 'category' | 'collection' | 'outlet' | 'unknown'>('all');
    const [primaryFilterValue, setPrimaryFilterValue] = useState<string | undefined>(undefined);

    const searchParams = useSearchParams();
    const params = useParams();
    const slug = params.slug as string[];

    console.log("Get slug", slug);
    console.log("Find primary filter type", primaryFilterType); // THIS SHOULD NOW BE 'category' for /test/product/earrings
    console.log("Get primary filter value", primaryFilterValue); // THIS SHOULD NOW BE 'earrings'

    const sortBy = searchParams.get("sortBy") || "";
    const searchQuery = searchParams.get("searchQuery") || "";

    const {
        minPrice,
        maxPrice,
        selectedMaterials,
        selectedSizes,
        selectedColors,
        outlet,
        updateSearchParams
    } = useFilter();

    useEffect(() => {
        async function fetchProductsBasedOnRoute() {
            setLoading(true);
            let fetchedData: ProductType[] = [];

            try {
                if (!slug || slug.length === 0) {
                    setPrimaryFilterType('all');
                    setPrimaryFilterValue(undefined);
                    fetchedData = await getAllProducts();
                } else if (slug.length === 1 && slug[0] === 'outlet') {
                    setPrimaryFilterType('outlet');
                    setPrimaryFilterValue('outlet');
                    fetchedData = await getProductsOnSale();
                } else if (slug.length === 1) {
                    const fallbackSlug = slug[0];

                    fetchedData = await getProductsByCategory(fallbackSlug);
                    if (fetchedData.length > 0) {
                        setPrimaryFilterType('category');
                        setPrimaryFilterValue(fallbackSlug);
                    } else {
                        fetchedData = await getProductsByCollection(fallbackSlug);
                        if (fetchedData.length > 0) {
                            setPrimaryFilterType('collection');
                            setPrimaryFilterValue(fallbackSlug);
                        } else {
                            setPrimaryFilterType('unknown');
                            setPrimaryFilterValue(fallbackSlug);
                        }
                    }
                } else if (slug.length === 2 && slug[0] === 'collection') {
                    const collectionSlug = slug[1];
                    fetchedData = await getProductsByCollection(collectionSlug);
                    setPrimaryFilterType('collection');
                    setPrimaryFilterValue(collectionSlug);
                } else {
                    setPrimaryFilterType('all');
                    setPrimaryFilterValue(undefined);
                    fetchedData = await getAllProducts();
                }

                setProducts(fetchedData);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setProducts([]);
            } finally {
                setLoading(false);
            }
        }

        fetchProductsBasedOnRoute();
    }, [slug]);

    //TODO: Could be create separating functionality for product group?

    const filtered = useMemo(() => {
        const searchedProducts = products.filter(product => {
            return !searchQuery ||
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (product.collection && product.collection.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (product.category && product.category.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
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

            const matchesOutletFilter = !outlet || product.isOnSale;

            return matchesPrice && matchesMaterials && matchesSizes && matchesColors && matchesOutletFilter;
        });
    }, [products, searchQuery, minPrice, maxPrice, selectedMaterials, selectedSizes, selectedColors, outlet]);

    if (sortBy === "oldest") {
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    } else if (sortBy === "newest") {
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === "cheapest") {
        filtered.sort((a, b) => {
            const priceA = Math.min(...a.items.map(item => outlet ? item.salePrice : item.price));
            const priceB = Math.min(...b.items.map(item => outlet ? item.salePrice : item.price));
            return priceA - priceB;
        });
    } else if (sortBy === "expensive") {
        filtered.sort((a, b) => {
            const priceA = Math.max(...a.items.map(item => outlet ? item.salePrice : item.price));
            const priceB = Math.max(...b.items.map(item => outlet ? item.salePrice : item.price));
            return priceB - priceA;
        });
    }

    const pageTitle = useMemo(() => {
        if (primaryFilterType === 'category' && primaryFilterValue) {
            return primaryFilterValue.charAt(0).toUpperCase() + primaryFilterValue.slice(1);
        }
        if (primaryFilterType === 'collection' && primaryFilterValue) {
            return primaryFilterValue.charAt(0).toUpperCase() + primaryFilterValue.slice(1);
        }
        if (primaryFilterType === 'outlet') {
            return "Outlet Products";
        }
        return "All Products";
    }, [primaryFilterType, primaryFilterValue]);


    const handleSortChange = (newSortType: string) => {
        updateSearchParams({ sortBy: newSortType || undefined });
    };


    return (
        <div className="w-full max-w-[1520px] px-[125px] flex flex-col justify-center gap-4">
            <div className="w-[1020px] h-6 flex flex-row justify-between mx-[120px]">
                <Sort onSortChange={handleSortChange} />
                <FilterSidebar products={products} />
            </div>
            <div className="w-full flex  items-center justify-center">
                <h1 className="text-[32px] font-bold capitalize">{pageTitle}</h1>
            </div>
            <div>
                <div className="flex flex-wrap gap-4 mx-[90px]">
                    {loading ? (
                        <p className="text-center w-full text-gray-500">Loading products...</p>
                    ) : filtered.length > 0 ? (
                        filtered.map((product) => (
                            <TestThumbnail key={product.id} product={product}/>
                        ))
                    ): (
                        <p className="text-center w-full text-gray-500">No products found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Page;