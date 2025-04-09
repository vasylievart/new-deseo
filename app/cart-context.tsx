"use client"
import { CartType } from "@/types/cart";
import { createContext, useContext, useEffect, useState } from "react";

interface CartContextProps {
    cart: CartType | null;
    fetchCart: (cartId: string) => Promise<void>; // Return a Promise for better control
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartType | null>(null);

    const fetchCart = async (cartId: string): Promise<void> => {
        try {
            const res = await fetch(`/api/cart/${cartId}`);
            if (res.ok) {
                const data = await res.json();
                setCart(data);
                console.log("Fetched cart data:", data);
            } else {
                console.error("Failed to fetch cart:", res.status);
                setCart(null);
                // Optionally, you could throw an error here to be caught by the caller
            }
        } catch (error) {
            console.error("Error fetching cart:", error);
            setCart(null);
            // Optionally, you could throw the error
        }
    };

    useEffect(() => {
        const storedCartId = localStorage.getItem("cartId");
        if (storedCartId) {
            fetchCart(storedCartId).catch(error => {
                console.error("Error during initial cart fetch:", error);
            });
        }
    }, []);

    const value: CartContextProps = { cart, fetchCart };
    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCartContext = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCartContext must be used within a CartProvider");
    }
    return context;
};