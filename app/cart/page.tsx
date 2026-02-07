"use client";

import React, {useEffect, useState} from "react";
import CartItemRow from "@/components/CartItemRow";
import {useCartStore} from "@/store/cart";
import CartSummary from "@/components/CartSummary";
import {Category, Collection} from "@prisma/client";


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
    sizeId: number;
}

export type ProductItem = {
    id: number;
    name: string;
    image: string;
    quantity: number;
    sizeId: number;
    sizes: {
        available: boolean;
        sizeId: number;
        itemId: number;
        size: {
            id: number;
            value: number;
        }
    }[];
    materials: {
        available: boolean;
        materialId: number;
        itemId: number;
        material: {
            id: number;
            name: string;
        };
    }[];
    colorId: number;
    colors: {
        available: boolean;
        colorId: number;
        itemId: number;
        color: {
            id: number;
            name: string;
        };
    }[];
    price: number;
    salePrice: number;
}



const CartPage =   () => {
    const {fetchCartItems, error, loading, items} = useCartStore();
    console.log("Data from api",items);
    const getAllColors = items.map((item) => item.colors.map((c) => c.color.name))
    console.log(getAllColors);
    const matchedColorId = items.map((item) => item.colors.find((c) => c.color.id === item.colorId));
    console.log("matchedColorId", matchedColorId);
    const matchedSizeId = items.map((item) => item.sizes.find((s) => s.size.id === item.sizeId));
    console.log("matchedSizeId", matchedSizeId);



    useEffect(() => {
        fetchCartItems();
    }, [fetchCartItems]);



    return (
        <div className="flex flex-col px-40 justify-center mb-8">
            <p className="text-center text-[32px] font-bold mb-4">Cart</p>
            <div className="flex flex-row w-[1200px] gap-4">
                <div className="w-[680px] flex flex-col">
                    <div
                        className="flex flex-row text-[16px] border-b-[1px] border-text_green justify-between px-6 mb-4">
                        <p className="w-[280px]">Product</p>
                        <p className="pl-[52px] w-[160px]">Price</p>
                        <p>Quantity</p>
                        <p>Subtotal</p>
                    </div>
                    <div style={{ maxHeight: '240px', overflowY: 'auto' }}  className="flex flex-col gap-2">
                        {loading && <p>Loading cart...</p>}
                        {error && <p className="text-red-500">Failed to load cart.</p>}
                        {!loading && !error && items.length === 0 && (
                            <p>Your cart is empty</p>
                        )}
                        {!loading && !error && items.map((item) => (
                            <CartItemRow key={item.id} item={item}/>
                        ))}
                    </div>
                </div>
                <CartSummary items ={items.map((item) => ({
                    price: Number(item.price),
                    quantity: item.quantity,
                    name: item.name,
                    image: item.image,
                    size: item.sizes,
                    materials: item.materials,
                    colors: item.colors
                }))}/>
            </div>
        </div>
    );
}

export default CartPage;
