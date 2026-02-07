"use client"

import React from "react";
import formatCurrency from "@/utils/FormatCurrency";
import Button from "@/components/Button";
import {useCheckout} from "@/hooks/useCheckout";
import {Category, Collection, Color, Material, Size} from "@prisma/client";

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

export type ProductItem = {
    id: number;
    name: string;
    image: string;
    quantity: number;
    sizes: {
        available: boolean;
        sizeId: number;
        itemId: number;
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
    salePrice?: number;
}



interface CartSummaryProps {
    items: ProductItem[];
}

const CartSummary: React.FC<CartSummaryProps> = ({ items }) => {
    const {checkout} = useCheckout();
    const subtotal = items.reduce((acc, item) => acc + Number(item.price) * item.quantity, 0 );

    const handleCheckout = async () => {
        try{
            await checkout({
                items,
                totalAmount: subtotal,
            });
        } catch (err) {
            console.error("Checkout error", err);
        }
    };

    return (
        <div className="w-[420px] h-[240px] flex flex-col gap-2 border border-text_green px-4">
            <h1 className="text-center text-[24px] font-semibold">Cart Total</h1>
            <div className="flex justify-between mb-4">Subtotal: <span>{formatCurrency(subtotal)}</span></div>
            <Button onClick={handleCheckout} className="main_button">CHECKOUT</Button>
        </div>
    );
};

export default CartSummary;