"use client"

import React from "react";
import formatCurrency from "@/utils/FormatCurrency";
import Button from "@/components/Button";
import {useRouter} from "next/navigation";

interface CartSummaryProps {
    subtotal: number;
    shipping: number;
}

const CartSummary: React.FC<CartSummaryProps> = ({ subtotal, shipping }) => {
    const router = useRouter();
    const total = subtotal + shipping;

    return (
        <div className="w-[420px] h-[240px] flex flex-col gap-2 border border-text_green px-4">
            <h1 className="text-center text-[24px] font-semibold">Cart Total</h1>
            <div className="flex justify-between">Subtotal: <span>{formatCurrency(subtotal)}</span></div>
            <div className="flex justify-between">Shipping: <span>{formatCurrency(shipping)}</span></div>
            <div className="flex justify-between text-[10px] mb-4 border-b-[1px] border-text_green">
                <input type="text" placeholder="Coupon number"
                       className="flex-1 text-[12px] px-2 py-1 border-none outline-none bg-transparent" />
                <button>Apply coupon</button>
            </div>
            <div className="flex justify-between">Total: <span>{formatCurrency(total)}</span></div>
            <Button onClick={() => router.push("/checkout")} className="main_button">CHECKOUT</Button>
        </div>
    );
};

export default CartSummary;