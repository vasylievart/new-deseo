"use client";

import React, {useCallback, useEffect, useState} from "react";
import { useSearchParams } from "next/navigation"; // Import useSearchParams for getting the category from the URL
import Thumbnail from "@/components/Thumbnail";
import { useFilter } from "@/utils/FilterContext";
import FilterSidebar from "@/components/FilterSidebar";
import Sort from "@/components/Sort";
import type {CartType} from "@/ui/Cart";
import {Category, Color, Material, Product, Size} from "@prisma/client";
import TestThumbnail from "@/components/TestThumbnail";

type ProductType  = {
    id: number;
    name: string;
    image: string;
    backgroundImage: string;
    isOnSale: boolean;
    category: Category[]
    items: ProductItem[];
    createdAt: Date;
}


type Category = {
    name: string;
}

type ProductItem = {
    sizes: Size[];
    materials: Material[];
    colors: Color[];
    price: number;
    salePrice: number;
}



const Page: React.FC = () => {
    const [products, setProducts] = useState<ProductType[]>([]);
    const [sortedProducts, setSortedProducts] = useState<ProductType[]>([]);
    const { minPrice, maxPrice, selectedMaterials, selectedSizes } = useFilter();
    const [sortType, setSortType] = useState<string>("");
   // const [cartId, setCartId] = useState<number | null>(null);
    //const [cart, setCart] = useState<CartType | null>(null);

    // Get category from URL params
    const searchParams = useSearchParams();
    const category = searchParams.get("category") || ""; // Fallback to an empty string if category is missing

    // Fetch products
    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await fetch(`/api/products?category=${category}`);
                if (!res.ok) {
                    throw new Error("Failed to fetch products");
                }
                const data: ProductType[] = await res.json();
                setProducts(data);
                console.log("jewelry data", data);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        }
        fetchProducts();
    }, [category]);

    // Filter & Sort products
    useEffect(() => {
        let filteredProducts = products.filter(product => {
            const matchesAtLeastOneItem = product.items.some(item => {
                const priceMatch = item.price >= minPrice && item.price <= maxPrice;

                const materialMatch = selectedMaterials.length === 0 ||
                    item.materials.some(material => selectedMaterials.includes(material.name) );

                const sizeMatch = selectedSizes.length === 0 ||
                    item.sizes.some(size => selectedSizes.includes(size.value));

                return priceMatch && materialMatch && sizeMatch;
            });
            return matchesAtLeastOneItem;
        });
        console.log("first filtered products", filteredProducts);

        if (category) {
            filteredProducts = filteredProducts.filter(product =>
            product.category.some(cat => cat.name === category)
            );
        }

        const getLowestPrice = (items: ProductItem[]) =>
            Math.min(...items.map(item => item.salePrice || item.price));

        // Sorting logic
        if (sortType === "oldest") {
            filteredProducts = [...filteredProducts].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        } else if (sortType === "newest") {
            filteredProducts = [...filteredProducts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        } else if (sortType === "cheapest") {
            filteredProducts = [...filteredProducts].sort((a, b) => getLowestPrice(a.items) - getLowestPrice(b.items));
        } else if (sortType === "expensive") {
            filteredProducts = [...filteredProducts].sort((a, b) => getLowestPrice(b.items) - getLowestPrice(a.items) );
        }

        setSortedProducts(filteredProducts);
        console.log("filteredProducts", filteredProducts);
    }, [products, minPrice, maxPrice, selectedMaterials, selectedSizes, sortType, category]);
    console.log("Sorted results",products, minPrice, maxPrice, selectedMaterials, selectedSizes, sortType, category );
    console.log("Sorted products", sortedProducts);


    /*useEffect(() => {
        const fetchOrCreateCart = async () => {
            const storedCartId = localStorage.getItem('cartId');

            if (storedCartId) {
                // Retrieve existing cart
                try {
                    const response = await fetch(`/api/cart/${storedCartId}`);
                    if (response.ok) {
                        const data = await response.json();
                        setCartId(data.id);
                        setCart(data);
                        console.log("Retrieved existing cart:", data);
                        return; // Exit the function
                    } else {
                        console.error("Error fetching existing cart, creating new one");
                        // If fetching fails, proceed to create a new cart
                    }
                } catch (error) {
                    console.error("Error fetching existing cart:", error);
                    // Proceed to create a new cart
                }
            }

            // Create a new cart if no stored cart ID or fetching failed
            try {
                const response = await fetch(`/api/cart/create`, { method: "POST"});
                if(response.ok) {
                    const data = await response.json();
                    setCartId(data.id);
                    setCart(data);
                    localStorage.setItem('cartId', data.id.toString()); // Store the new cart ID
                    console.log("Created new cart:", data);
                } else {
                    console.error("Error creating cart");
                }
            } catch (error) {
                console.error("Error creating cart:", error);
            }
        }
        fetchOrCreateCart();
    }, []);


    const updateCartState = useCallback(async () => {
        if (cartId) {
            try {
                const response = await fetch(`/api/cart/${cartId}`, {
                    cache: 'no-store', // Important for getting the latest data
                });
                if (response.ok) {
                    const cartData: CartType = await response.json();
                    setCart(cartData);
                } else {
                    console.error('Failed to fetch updated cart');
                }
            } catch (error) {
                console.error('Error fetching updated cart:', error);
            }
        }
    }, [cartId]);*/


    return (
        <div className="w-full max-w-[1520px] px-[125px] flex flex-wrap justify-center gap-4">
            <div className="w-[1020px] h-6 flex flex-row justify-between">
                <Sort onSortChange={setSortType} />
                <FilterSidebar />
            </div>
            <div className="w-full flex  items-center justify-center">
                <h1 className="text-[32px] font-bold capitalize">{category ? category : "All Products"}</h1>
            </div>
                {sortedProducts.length > 0 ? (
                    sortedProducts.map(product => <TestThumbnail key={product.id} product={product} />)
                ) : (
                    <p className="text-center w-full text-gray-500">Loading products...</p>
                )}
        </div>
    );
};

export default Page;
