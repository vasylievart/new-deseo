"use client";

import React, { useEffect, useState } from "react";
import CartItemRow from "@/components/CartItemRow";
import PaymentDetails from "@/components/PaymentDetails";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe, Appearance } from "@stripe/stripe-js";
import Checkout from "@/components/CheckoutPage";
import { appearance as customAppearance } from "@/lib/appearance";
import {useOrderByToken} from "@/hooks/useOrderByToken";
import {useShippingCost} from "@/hooks/useShippingCost";


if (process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY === undefined) {
    throw new Error("NEXT_PUBLIC_STRIPE_PUBLIC_KEY is not defined");
}
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

const CheckoutPage: React.FC = () => {
    const [submitUserInfo, setSubmitUserInfo] = React.useState<null | (() => Promise<boolean>)>(null);
    const {order, loading, error, token } = useOrderByToken();
    const [formData, setFormData] = useState({name: "",
        surname: "",
        email: "",
        country: "",
        city: "",
        deliveryAddress: "",
        postAddress: "",
        directionDetails: "",
        comment: ""});
    const shippingCost = useShippingCost(formData.country);
    const [clientSecret, setClientSecret] = useState<string | null>(null);
    console.log("Data:", token, order);


    useEffect(() => {
        if(!order?.totalAmount) return;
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
            }
        };

        fetchClientSecret();
    }, [order?.totalAmount]);

    const options:
        | { clientSecret: string; appearance: Appearance }
        | undefined = clientSecret
        ? { clientSecret, appearance: customAppearance as Appearance }
        : undefined;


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
            {order?.items?.length  ? order.items.map((item) => (
                <CartItemRow key={item.id} item={item}/>
            )): "Not Found"}
            </div>
            <PaymentDetails formData={formData} setFormData={setFormData} token={token}   onSubmitExternal = {setSubmitUserInfo} />
        </div>
            {clientSecret && options ? (
                <Elements stripe={stripePromise} options={options}>
            <Checkout totalAmount={order?.totalAmount ?? 0} shippingCost={shippingCost.shippingCost ?? 0} submitUserInfo={submitUserInfo} />
            </Elements>
            ) : (
                <div>Loading payment...</div>
            )}
            </div>
            </div>
        );
        };

        export default CheckoutPage;
        "use client"

        import React from "react";
        import formatCurrency from "@/utils/FormatCurrency";
        import Button from "@/components/Button";
        import {useRouter} from "next/navigation";
        import {PaymentElement, useElements, useStripe} from "@stripe/react-stripe-js";
        import {Banknote} from "lucide-react";
        import {useCoupon} from "@/hooks/useCoupon";


        interface CartSummaryProps {
            totalAmount: number;
            shippingCost: number;
            submitUserInfo: (() => Promise<boolean>) | null;

        }

        const Checkout: React.FC<CartSummaryProps> = ({totalAmount, shippingCost, submitUserInfo}) => {
            const {couponCode, setCouponCode, discount, error, applyCoupon } = useCoupon();
            const router = useRouter();
            const stripe = useStripe();
            const elements = useElements();
            const totalAmountWithShipping = (totalAmount + shippingCost);
            const discountAmount = totalAmount * discount;
            const totalWithDiscount = (totalAmount + shippingCost) - discountAmount;


            const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
                event.preventDefault();

                if (!stripe || !elements) {
                    console.error("Stripe.js has not loaded yet.");
                    return;
                }

                if (typeof submitUserInfo === "function") {
                    const success = await submitUserInfo();
                    if (!success) {
                        console.error("Failed to update user info.");
                        return;
                    }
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
            <div className="flex justify-between">Total: <span>{formatCurrency(totalAmount)}</span></div>
            <div className="flex justify-between">Shipping: <span>{formatCurrency(shippingCost)}</span></div>
            <div className="flex justify-between text-[10px] mb-4 border-b-[1px] border-text_green">
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                <input type="text"
            placeholder="Coupon number"
            onChange={(e) => setCouponCode(e.target.value)}
            value={couponCode}
            className="flex-1 text-[12px] px-2 py-1 border-none outline-none bg-transparent"/>
            <button onClick={applyCoupon}>Apply coupon</button>
            </div>
            {discount ?
                <div className="flex justify-between">Total: <span>{formatCurrency(totalWithDiscount)}</span></div> :
                <div className="flex justify-between">Total: <span>{formatCurrency(totalAmountWithShipping)}</span>
            </div>}
            <form className="bg-text_green p-4 mb-4" onSubmit={handleSubmit}>
            <PaymentElement/>
            <span className="w-full flex flex-row justify-center">
            <Button
                type="submit"
                className="flex flex-row w-[120px] h-[32px] items-center justify-center text-text_beige border-2 border-text_beige mt-4 p-4"
                disabled={!stripe}>PAY <Banknote className="ml-2 mb-1"/></Button>
                </span>

                </form>

                </div>
            );
            };

            export default Checkout;
            import React, {useEffect} from 'react';
            import Input from "@/components/Input";
            import Textarea from "@/components/Textarea";

            interface FormData {
                name: string;
                surname: string;
                email: string;
                country: string;
                city: string;
                deliveryAddress: string;
                postAddress: string;
                directionDetails: string;
                comment: string;
            }

            interface PaymentDetailsProps {
                formData: FormData;
                setFormData: (cb: (prev: FormData) => FormData) => void;
                token: string | null;
                onSubmitExternal?: (submit: () => Promise<boolean>) => void;
            }

            const PaymentDetails: React.FC<PaymentDetailsProps> = ({formData, setFormData, token, onSubmitExternal} ) => {
                const handleChange = (field: string) => (value: string) => {
                    setFormData((prev) => ({
                        ...prev,
                        [field]: value,
                    }));
                }

                const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
                    e.preventDefault();
                    await handleSubmit();
                };

                const handleSubmit = async (): Promise<boolean> => {
                    console.log("Form Data:", formData);

                    if (!token) {
                        console.error("Missing token.");
                        return false;
                    }

                    try {
                        const response = await fetch(`/api/order/${token}`, {
                            method: 'PATCH',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                fullName: formData.name + " " + formData.surname,
                                email: formData.email,
                                phone: "",
                                country: formData.country,
                                city: formData.city,
                                deliveryAddress: formData.deliveryAddress,
                                postAddress: formData.postAddress,
                                comment: formData.comment,
                            }),
                        });
                        console.log(response);


                        if (!response.ok) {
                            console.error("Failed to update order");
                            return false;
                        }

                        const updatedOrder = await response.json();
                        console.log("Order updated:", updatedOrder);
                        return true;

                    } catch (error) {
                        console.error(error);
                        return false;
                    }
                }
                useEffect(() => {
                    if (onSubmitExternal) {
                        onSubmitExternal(handleSubmit);
                    }
                }, [onSubmitExternal]);

                return (
                    <div className="flex flex-col gap-2">
                    <span className="flex justify-center text-[24px] font-bold mt-2">Payment Information</span>
                <div className="flex justify-center">
                <form onSubmit={handleFormSubmit}>
                <Input
                    label="Name *"
                name="name"
                value={formData.name}
                onChange={handleChange("name")}
                type="text"
                className="flex-1"
                />
                <Input
                    label="Surname *"
                name="surname"
                value={formData.surname}
                onChange={handleChange("surname")}
                type="text"
                className="flex-1"
                />
                <Input
                    label="Email *"
                name="email"
                value={formData.email}
                onChange={handleChange("email")}
                type="text"
                />
                <span className="flex justify-center text-[24px] font-bold mt-2">Delivery Information</span>
                <div>
                <Input
                    label="Country *"
                name="country"
                value={formData.country}
                onChange= {handleChange("country")}
                type="text"
                />
                <Input
                    label="City *"
                name="city"
                value={formData.city}
                onChange={handleChange("city")}
                type="text"
                />
                <Input
                    label="Delivery Address *"
                name="deliveryAddress"
                value={formData.deliveryAddress}
                onChange={handleChange("deliveryAddress")}
                type="text"
                />
                <Input
                    label="Post Address *"
                name="postAddress"
                value={formData.postAddress}
                onChange={handleChange("postAddress")}
                type="text"
                />
                <Input
                    label="Direction details"
                name="directionDetails"
                value={formData.directionDetails}
                placeholder="Street, building, appartment"
                onChange={handleChange("directionDetails")}
                type="text"
                className="mb-2"
                />
                <Textarea
                    value={formData.comment}
                label="Comment"
                onChange={handleChange("comment")}
                placeholder="Comment to your delivery"
                name="comment"
                    />
                    </div>
                    </form>
                    </div>
                    </div>
            );
            };

            export default PaymentDetails;

