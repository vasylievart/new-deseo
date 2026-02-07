"use client";

import React, { useEffect, useState, useCallback } from "react";
import CartItemRow from "@/components/CartItemRow";
import PaymentDetails from "@/components/PaymentDetails";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe, Appearance } from "@stripe/stripe-js";
import Checkout from "@/components/CheckoutPage"; // Corrected import path
import { appearance as customAppearance } from "@/lib/appearance";
import { useOrderByToken } from "@/hooks/useOrderByToken";
import { useShippingCost } from "@/hooks/useShippingCost";


if (process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY === undefined) {
    throw new Error("NEXT_PUBLIC_STRIPE_PUBLIC_KEY is not defined");
}
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

const CheckoutPage: React.FC = () => {
    const [submitUserInfo, setSubmitUserInfo] = useState<(() => Promise<boolean>) | null>(null);
    const { order, loading, error, token } = useOrderByToken();
    const [formData, setFormData] = useState({
        name: "",
        surname: "",
        email: "",
        country: "",
        city: "",
        deliveryAddress: "",
        postAddress: "",
        directionDetails: "",
        comment: "",
    });
    const shippingCost = useShippingCost(formData.country);
    const [clientSecret, setClientSecret] = useState<string | null>(null);
    const [paymentError, setPaymentError] = useState<string | null>(null); // State for payment errors

    console.log("Data:", token, order);

    useEffect(() => {
        if (!order?.totalAmount) return;
        const fetchClientSecret = async () => {
            try {
                const res = await fetch("/api/create-payment-intent", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ amount: order.totalAmount * 100 }), // Convert to cents
                });
                const data = await res.json();
                if (data.clientSecret) {
                    setClientSecret(data.clientSecret);
                }
            } catch (error) {
                console.error("Error fetching client secret:", error);
                setPaymentError("Failed to initialize payment."); // Set error state
            }
        };

        fetchClientSecret();
    }, [order?.totalAmount]);

    const options:
        | { clientSecret: string; appearance: Appearance }
        | undefined = clientSecret
        ? { clientSecret, appearance: customAppearance as Appearance }
        : undefined;

    // Use useCallback to memoize the handleSubmit function.  This prevents
    // unnecessary re-renders of the Checkout component.
    const handlePayment = useCallback(async (event: React.FormEvent<HTMLFormElement>, stripeInstance: any, elementsInstance: any, routerInstance: any) => {
        event.preventDefault();

        if (!stripeInstance || !elementsInstance) {
            console.error("Stripe.js has not loaded yet.");
            setPaymentError("Stripe.js has not loaded correctly.");
            return;
        }

        if (typeof submitUserInfo === "function") {
            const success = await submitUserInfo(); // Await the promise
            if (!success) {
                console.error("Failed to update user info.");
                setPaymentError("Please complete your information before proceeding.");
                return;
            }
        } else {
            // Handle case where submitUserInfo is not set (e.g., user is logged in)
            console.log("User info submission not required (user logged in).");
        }

        // Reset payment error state
        setPaymentError(null);

        const result = await stripeInstance.confirmPayment({
            elements: elementsInstance,
            confirmParams: {
                return_url: window.location.origin + "/success",
            },
        });

        if (result.error) {
            console.error(result.error.message);
            setPaymentError(result.error.message); // Set error message
        } else {
            routerInstance.push("/success");
        }
    }, [submitUserInfo]);

    return (
        <div className="flex flex-col px-40 justify-center">
            <p className="text-center text-[32px] font-bold mb-4">Order # {order?.id}</p>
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
                        {loading && <p>Loading your order...</p>}
                        {error && <p className="text-red-600">Error: {error}</p>}
                        {!order && <p>Order not found.</p>}
                        {order?.items?.length ? (
                            order.items.map((item) => (
                                <CartItemRow key={item.id} item={item} />
                            ))
                        ) : (
                            "Not Found"
                        )}
                    </div>
                    <PaymentDetails
                        formData={formData}
                        setFormData={setFormData}
                        token={token}
                        onSubmitExternal={setSubmitUserInfo}
                    />
                </div>
                {clientSecret && options ? (
                    <Elements stripe={stripePromise} options={options}>
                        <Checkout
                            totalAmount={order?.totalAmount ?? 0}
                            shippingCost={shippingCost.shippingCost ?? 0}
                            handlePayment={handlePayment} // Pass handlePayment
                            paymentError={paymentError}
                        />
                    </Elements>
                ) : (
                    <div>Loading payment...</div>
                )}
            </div>
        </div>
    );
};

export default CheckoutPage;
