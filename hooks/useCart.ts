import { useEffect, useState } from 'react';
import { CartType } from "@/types/cart";

export function useCart(initialCartId: number | null) {
    const [cart, setCart] = useState<CartType | null>(null);
    const [loading, setLoading] = useState(true);
    //const [cartId, setCartId] = useState(initialCartId);

    const cartId = initialCartId;

    const fetchCart = async () => {
        if(cartId) {
            setLoading(true);
            console.log("I have cartId from fetch", cartId);
            console.log('Try to new values  in useCart:', initialCartId);
            try {
                const res = await fetch(`/api/cart/${cartId}`);
                console.log("Response from cart", res);
                if(res.ok){
                    const data = await res.json();
                    setCart(data);
                    console.log("Fetched data in fetchCart func:",data);
                } else {
                    console.error('Error fetching cart:', res.status);
                    setCart(null);
                }
            } catch (error) {
                console.error('Error fetching cart:', error);
                setCart(null);
            } finally {
                setLoading(false);
            }
        } else {
            setLoading(false);
            setCart(null);
            console.warn("Cart ID not available for fetching.");
        }
    };

    const addToCart = async (productId: number, quantity = 1) => {
        if (cartId) {
            try {
                const res = await fetch('/api/cart/items', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({cartId, productId, quantity })
                });

                if (res.ok) {
                    const updatedCart = await res.json();
                    setCart(updatedCart);
                } else {
                    console.error('Error adding to cart:', res.status);
                }
            } catch (error) {
                console.error('Error adding to cart:', error);
            }
        }else {
            console.warn("Cart ID not available for adding to cart.");
        }
    };

    useEffect(() =>  {
      fetchCart()
    }, [cartId, fetchCart]);



    return { cart, loading, addToCart, fetchCart };
}

