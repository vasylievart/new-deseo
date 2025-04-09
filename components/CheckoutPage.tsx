"use client"

import React from "react";
import formatCurrency from "@/utils/FormatCurrency";
import Button from "@/components/Button";
import {useRouter} from "next/navigation";
import {PaymentElement, useElements, useStripe} from "@stripe/react-stripe-js";
import {Banknote} from "lucide-react";


interface CartSummaryProps {
    subtotal: number;
    shipping: number;
    total: number;
}

const CheckoutPage: React.FC<CartSummaryProps> = ({ subtotal, shipping, total }) => {
    const router = useRouter();
    const stripe = useStripe();
    const elements = useElements();


    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!stripe || !elements) {
            console.error("Stripe.js has not loaded yet.");
            return;
        }

        const result = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: window.location.origin + "/success",
            },
        });

        if (result.error) {
            console.error(result.error.message);
        } else {
            router.push("/success");
        }
    };

    return (
        <div className="w-[420px] h-[720px] flex flex-col gap-2 border border-text_green px-4">
            <h1 className="text-center text-[24px] font-semibold">Cart Total</h1>
            <div className="flex justify-between">Subtotal: <span>{formatCurrency(subtotal)}</span></div>
            <div className="flex justify-between">Shipping: <span>{formatCurrency(shipping)}</span></div>
            <div className="flex justify-between text-[10px] mb-4 border-b-[1px] border-text_green">
                <input type="text" placeholder="Coupon number"
                       className="flex-1 text-[12px] px-2 py-1 border-none outline-none bg-transparent" />
                <button>Apply coupon</button>
            </div>
            <div className="flex justify-between">Total: <span>{formatCurrency(total)}</span></div>
            <form className="bg-text_green p-4 mb-4" onSubmit={handleSubmit}>
                <PaymentElement/>
                <span className="w-full flex flex-row justify-center">
                    <Button className="flex flex-row w-[120px] h-[32px] items-center justify-center text-text_beige border-2 border-text_beige mt-4 p-4" disabled={!stripe}>PAY <Banknote className="ml-2 mb-1" /></Button>
                </span>

            </form>

        </div>
    );
};

export default CheckoutPage;