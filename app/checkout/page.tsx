"use client";

import React, { useEffect, useState } from "react";
import CartItemRow from "@/components/CartItemRow";
import PaymentDetails from "@/components/PaymentDetails";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe, Appearance } from "@stripe/stripe-js";
import CheckoutPage from "@/components/CheckoutPage";
import { appearance as customAppearance } from "@/lib/appearance";

type CartItem = {
    image: string;
    name: string;
    sizes: number[];
    color: string;
    price: number;
    quantity: number;
};

const products: CartItem[] = [
    { name: "Beautiful Ring", price: 25.00, image: "/ring-1.png", sizes: [17], color: "white", quantity: 1 },
    { name: "Beautiful Ring", price: 25.00, image: "/ring-1.png", sizes: [17], color: "white", quantity: 2 },
];

if (process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY === undefined) {
    throw new Error("NEXT_PUBLIC_STRIPE_PUBLIC_KEY is not defined");
}
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

const CartPage: React.FC = () => {
    const shipping = 7.5;
    const subtotal = products.reduce((acc, product) => acc + product.price * product.quantity, 0);
    const total = subtotal + shipping;

    const [clientSecret, setClientSecret] = useState<string | null>(null);


    useEffect(() => {
        const fetchClientSecret = async () => {
            try {
                const res = await fetch("/api/create-payment-intent", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ amount: total * 100 }), // Convert to cents
                });
                const data = await res.json();
                if (data.clientSecret) setClientSecret(data.clientSecret);
            } catch (error) {
                console.error("Error fetching client secret:", error);
            }
        };

        void fetchClientSecret();
    }, [total]);

    const options:
        | { clientSecret: string; appearance: Appearance }
        | undefined = clientSecret
        ? { clientSecret, appearance: customAppearance as Appearance }
        : undefined;

    return (
        <div className="flex flex-col px-40 justify-center">
            <p className="text-center text-[32px] font-bold mb-4">Cart</p>
            <div className="flex flex-row w-[1200px] gap-4">
                <div className="w-[680px] flex flex-col">
                    <div
                        className="flex flex-row text-[16px] border-b-[1px] border-text_green justify-between px-6 mb-4"
                    >
                        <p className="w-[280px]">Product</p>
                        <p className="pl-[52px] w-[160px]">Price</p>
                        <p>Quantity</p>
                        <p>Subtotal</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        {products.map((product, index) => (
                            <CartItemRow key={index} product={product} />
                        ))}
                    </div>
                    <PaymentDetails />
                </div>
                {clientSecret && options ? (
                    <Elements stripe={stripePromise} options={options}>
                        <CheckoutPage subtotal={subtotal} shipping={shipping} total={total} />
                    </Elements>
                ) : (
                    <div>Loading payment...</div>
                )}
            </div>
        </div>
    );
};

export default CartPage;