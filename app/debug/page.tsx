"use client";

import { useEffect } from "react";
import {useCartContext} from "@/app/cart-context";


export default function CartDebugPage() {
    const { cart, fetchCart } = useCartContext();

    useEffect(() => {
        const storedCartId = localStorage.getItem("cartId");
        if (storedCartId) {
            fetchCart(storedCartId);
        }
    }, []);
    console.log("This card was fetched from context and my api ",cart);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">🧪 Cart Debug Page</h1>

            <div className="mb-4">
                <strong>Cart ID:</strong> {localStorage.getItem("cartId") ?? "Not found"}
            </div>

            <div className="mb-4">
                <strong>Cart Content:</strong>
                <pre className="bg-gray-100 p-4 rounded mt-2 text-sm">
                    {cart ? JSON.stringify(cart, null, 2) : "No cart loaded"}
                </pre>
            </div>

            <button
                onClick={() => {
                    const id = localStorage.getItem("cartId");
                    if (id) fetchCart(id);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Refresh Cart
            </button>
        </div>
    );
}
