"use client"

import React from "react";
import formatCurrency from "@/utils/FormatCurrency";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { Banknote } from "lucide-react";
import { useCoupon } from "@/hooks/useCoupon";

interface CartSummaryProps {
    totalAmount: number;
    shippingCost: number;
    handlePayment: (event: React.FormEvent<HTMLFormElement>, stripe: any, elements: any, router: any) => Promise<void>; // Add handlePayment prop
    paymentError: string | null;
}

const Checkout: React.FC<CartSummaryProps> = ({ totalAmount, shippingCost, handlePayment, paymentError }) => {
    const { couponCode, setCouponCode, discount, error, applyCoupon } = useCoupon();
    const router = useRouter();
    const stripe = useStripe();
    const elements = useElements();
    const totalAmountWithShipping = (totalAmount + shippingCost);
    const discountAmount = totalAmount * discount;
    const totalWithDiscount = (totalAmount + shippingCost) - discountAmount;

    const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (stripe && elements) {
            handlePayment(event, stripe, elements, router);
        }
    };

    return (
        <div className="w-[420px] h-[720px] flex flex-col gap-2 border border-text_green px-4">
            <h1 className="text-center text-[24px] font-semibold">Cart Total</h1>
            <div className="flex justify-between">Total: <span>{formatCurrency(totalAmount)}</span></div>
            <div className="flex justify-between">Shipping: <span>{formatCurrency(shippingCost)}</span></div>
            <div className="flex justify-between text-[10px] mb-4 border-b-[1px] border-text_green">
                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                <input type="text"
                       placeholder="Coupon number"
                       onChange={(e) => setCouponCode(e.target.value)}
                       value={couponCode}
                       className="flex-1 text-[12px] px-2 py-1 border-none outline-none bg-transparent" />
                <button onClick={applyCoupon}>Apply coupon</button>
            </div>
            {discount ?
                <div className="flex justify-between">Total: <span>{formatCurrency(totalWithDiscount)}</span></div> :
                <div className="flex justify-between">Total: <span>{formatCurrency(totalAmountWithShipping)}</span>
                </div>}
            <form className="bg-text_green p-4 mb-4" onSubmit={handleFormSubmit}>
                <PaymentElement />
                {paymentError && <p className="text-red-500 text-sm mb-2">{paymentError}</p>} {/* Display error */}
                <span className="w-full flex flex-row justify-center">
                    <Button
                        type="submit"
                        className="flex flex-row w-[120px] h-[32px] items-center justify-center text-text_beige border-2 border-text_beige mt-4 p-4"
                        disabled={!stripe}>
                        PAY <Banknote className="ml-2 mb-1" />
                    </Button>
                </span>
            </form>
        </div>
    );
};

export default Checkout;
