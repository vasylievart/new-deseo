"use client";

import Image from "next/image";
import Button from "@/components/Button";
import Counter from "@/components/Counter";
import formatCurrency from "@/utils/FormatCurrency";
import FormatSizes from "@/utils/FormatSizes";
import {useRouter} from "next/navigation";
import React from "react";
import {Product} from "@/types/cart";
import {useCartContext} from "@/app/cart-context";


export type CartItem = {
    id: number;
    productId: number;
    quantity: number;
    product: Product;
};

type Cart =  {
    id: number;
    createdAt?: Date;
    items: CartItem[];
};
export type CartType = Cart;

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
}

const CartPopUp: React.FC<CartProps> = ({isOpen, onClose, }) => {
    const router = useRouter();
    const {cart} = useCartContext();
    console.log(cart);

    if (!cart) {
        return <div>Cart not found</div>;
    }

    if(!cart || cart.items.length === 0) {
        return <p>Your cart is empty.</p>
    }
    if (!isOpen) return null;


    const totalPrice = cart.items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

    return (
        <div onClick={onClose} className="fixed inset-0 flex items-center justify-end bg-black/30 z-50">
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-[400px] h-full bg-text_beige shadow-lg p-4 flex flex-col"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    style={{top: "16px", right: "12px"}}
                    className="absolute w-6 h-6 bg-text_green hover:bg-text_beige
                               rounded-full text-text_beige hover:text-text_green flex items-center
                               justify-center transition-colors"
                >
                    ✕
                </button>

                {/* Cart Content */}
                {cart.items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full">
                        <p>Your cart is empty</p>
                    </div>
                ) : (
                    <>
                        <h2 className="text-xl font-bold mb-4">Cart</h2>

                        {/* Product List */}
                        <div className="flex flex-col gap-4">
                            {cart.items.map((cartItem) => (
                                <div key={cartItem.id} className="flex flex-col items-center gap-4">
                                    <div className="flex flex-row items-start w-full gap-4">
                                        <Image
                                            src={cartItem.product.image}
                                            alt={cartItem.product.name}
                                            width={36}
                                            height={36}
                                            className="rounded-md object-cover"
                                        />
                                        <div className="flex flex-row gap-4">
                                            <p className="text-[12px] font-bold">{cartItem.product.name}</p>
                                            <p className="text-[12px]">{FormatSizes(cartItem.product.sizes)}</p>
                                            <p className="text-[12px]">{cartItem.product.colors.join(", ")}</p>
                                            <button className="text-[12px]">x</button>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Counter
                                                className="w-[48px] h-4 text-[10px] border border-text_green opacity-80 justify-between p-1"/>
                                            <p className="text-[10px] font-semibold">{formatCurrency(Number(cartItem.product.price))}</p>
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>

                        {/* Total Price & Checkout */}
                        <div style={{left: "30%"}} className="absolute flex flex-col bottom-0">
                            <p className="text-lg font-semibold">Total: {formatCurrency(totalPrice)}</p>
                            <Button onClick={() => router.push("/cart")}
                                    className="border border-text_green font-bold mt-2 w-full p-1">Go To Cart</Button>
                            <Button className="main_button mt-2 w-full">Go To Checkout</Button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CartPopUp;
