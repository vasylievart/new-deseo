"use client"

import React, {useEffect, useMemo, useState} from "react";
import {useParams, useSearchParams} from "next/navigation";

import TestThumbnail from "@/components/TestThumbnail";
import Sort from "@/components/Sort";
import FilterSidebar from "@/components/FilterSidebar";
import {useFilter} from "@/utils/FilterContext";

import {Category, Collection, Color, Material, Size} from "@prisma/client";




type ProductType  = {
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


const Page =  () =>  {
    const [products, setProducts] = useState<ProductType[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    //const [sortType, setSortType] = useState<string>(useSearchParams().get("sortBy") || "");


    const searchParams = useSearchParams();
    const params = useParams();
    const collection = params.collection as string;
    const category = params.category as string;


    const sortBy = searchParams.get("sortBy") || "";

    const searchQuery = searchParams.get("searchQuery") || "";
    console.log("Search params from client",searchQuery);

    const {
        minPrice,
        maxPrice,
        selectedMaterials,
        selectedSizes,
        selectedColors,
        outlet,
        updateSearchParams
    } = useFilter();

    const sortType = sortBy;

    useEffect(() => {
        async function fetchProduct() {
            let apiUrl = '/api/products/';

            if (category) {
                apiUrl = `/api/products/${category}`;
            } else if (collection) {
                apiUrl = `/api/products/collection/${collection}`;
            }
            try {
                const res = await fetch(apiUrl);
                if (!res.ok) throw new Error(`Status: ${res.status}`);
                const data = await res.json();
                console.log("Success", data);
                setProducts(data);
            } catch (err) {
                console.error("Client fetch error:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [category, collection]);
    console.log("Products", products);



    const handleSortChange = (newSortType: string) => {
        updateSearchParams({ sortBy: newSortType || undefined });
    };



    return (
        <div className="w-full max-w-[1520px] px-[125px] flex flex-col justify-center gap-4">
            <div className="w-[1020px] h-6 flex flex-row justify-between mx-[120px]">
                <Sort onSortChange={handleSortChange} />
                <FilterSidebar products={products}/>
            </div>
            <div className="w-full flex  items-center justify-center">
                <h1 className="text-[32px] font-bold capitalize">{collection ? collection : category ? category : "All products"}</h1>
            </div>
            <div>
                <div className="flex flex-wrap gap-4 mx-[90px]">
                    {loading ? (
                        <p className="text-center w-full text-gray-500">Loading products...</p>
                    ) : products.length > 0 ? (
                        products.map((product) => (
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