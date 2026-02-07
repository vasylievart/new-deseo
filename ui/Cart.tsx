"use client";

import Image from "next/image";
import Button from "@/components/Button";
import Counter from "@/components/Counter";
import formatCurrency from "@/utils/FormatCurrency";
import {useRouter} from "next/navigation";
import React, {useEffect, useMemo, useState} from "react";
import {useCartStore} from "@/store/cart";
import {updateItemQuantity} from "@/servies/cart";
import {CartItem} from "@prisma/client";

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
}



const CartPopUp: React.FC<CartProps> = ({isOpen, onClose, }) => {
    const router = useRouter();
    const {fetchCartItems, removeCartItem, items} = useCartStore();


    useEffect(() => {
        if (isOpen){
            fetchCartItems();
        }
    }, [isOpen,fetchCartItems]);


    const totalPrice = useMemo(() => {
        return items.reduce((acc, item) => {
            return acc + item.price; // Simply sum the `price` field
        }, 0);
    }, [items]);


    const handleDeleteItem = async (id: number) => {
        await removeCartItem(id);
    };

    const handleUpdateItemsQuantity = async (
        id: number,
        newQuantity: number,
    ) => {
        useCartStore.setState((state) => ({
            items: state.items.map((item) =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            )
        }));


        await updateItemQuantity(id, newQuantity);
        await fetchCartItems();
    };

    if (!isOpen) return null;

    console.log("Items in cart", items);
    console.log("Total price", totalPrice);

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
                {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full">
                        <p>Your cart is empty</p>
                    </div>
                ) : (
                    <>
                        <h2 className="text-xl font-bold mb-4">Cart</h2>

                        {/* Product List */}
                        <div className="flex flex-col gap-4">
                            {items.map((cartItem) => (
                                <div key={cartItem.id} className="flex flex-col items-center gap-4">
                                    <div className="flex flex-row items-start w-full gap-4">
                                        <Image
                                            src={cartItem.image}
                                            alt={cartItem.name}
                                            width={36}
                                            height={36}
                                            className="rounded-md object-cover"
                                        />
                                        <div className="flex flex-row gap-4 items-center">
                                            <p className=" w-[160px] text-[12px] font-bold">{cartItem.name}</p>
                                            <Counter className="h-8" initialQuantity={cartItem.quantity}
                                                     onChange={(newQty) => handleUpdateItemsQuantity(cartItem.id, newQty)}/>
                                            <button onClick={() => {handleDeleteItem(cartItem.id)}} className="text-[12px]">x</button>
                                            <p className="text-[10px] font-semibold">{formatCurrency(Number(cartItem.price))}</p>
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


