"use client";

import React, {useEffect} from "react";
import CartItemRow from "@/components/CartItemRow";
import {Cart, CartItem, Product, ProductItem} from "@prisma/client";
import {useCartStore} from "@/store/cart";
import CartSummary from "@/components/CartSummary";

type FullCartItem = CartItem & {
    productItem: ProductItem & {
        product: Product;
    };
};

type FullCart = Cart & {
    items: FullCartItem[];
};




const CartPage =   () => {
    /*const [cart, setCart] = useState<FullCart|null>(null);
    useEffect(() => {
        async function fetchCart() {
            try {
                const res = await fetch("/api/cart");
                if (!res.ok) {
                    throw new Error("Failed to fetch cart");
                }
                const data: FullCart = await res.json();
                setCart(data);
                console.log("This is cart data from test api:",data, res);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        }
        fetchCart();
    }, []);*/

    const {fetchCartItems, error, loading, items} = useCartStore();

    useEffect(() => {
        fetchCartItems();// <- called once when the component mounts
    }, [fetchCartItems]);


    return (
        <div className="flex flex-col px-40 justify-center">
            <p className="text-center text-[32px] font-bold mb-4">Cart</p>
            <div className="flex flex-row w-[1200px] gap-4">
                <div className="w-[680px] flex flex-col">
                    <div
                        className="flex flex-row text-[16px] border-b-[1px] border-text_green justify-between px-6 mb-4">
                        <p className="w-[280px]">Product</p>
                        <p className="pl-[52px] w-[160px]">Price</p>
                        <p>Quantity</p>
                        <p>Subtotal</p>
                    </div>
                    <div style={{ maxHeight: '240px', overflowY: 'auto' }}  className="flex flex-col gap-2">
                        {loading && <p>Loading cart...</p>}
                        {error && <p className="text-red-500">Failed to load cart.</p>}
                        {!loading && !error && items.length === 0 && (
                            <p>Your cart is empty</p>
                        )}
                        {!loading && !error && items.map((item) => (
                            <CartItemRow key={item.id} item={item}/>
                        ))}
                    </div>
                </div>
                <CartSummary items={items.map((item) => ({
                    id: item.id,
                    price: Number(item.price),
                    quantity: item.quantity,
                    name: item.name,
                    image: item.image,
                    sizes: item.sizes,
                    materials: item.materials,
                    colors: item.colors
                }))}/>
            </div>
        </div>
    );
}

export default CartPage;