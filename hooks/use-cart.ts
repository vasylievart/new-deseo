import React from 'react';
import {CartStateItem} from "@/lib/get-cart-details";
import {CreateCartItemValues} from "@/app/servies/dto/cart.dto";
import {useCartStore} from "@/store/cart";


type ReturnProps = {
    totalAmount: number;
    items: CartStateItem[];
    loading: boolean;
    updateItemQuantity: (id: number, quantity: number) => void;
    removeCartItem: (id: number) => void;
    addCartItem: (values: CreateCartItemValues) => void;
};

export const useCart = (): ReturnProps => {
    const cartState = useCartStore((state) => state);

    React.useEffect(() => {
        cartState.fetchCartItems();
    }, [cartState]);
    console.log("useCart", cartState);

    return cartState;
};
