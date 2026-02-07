// lib/cart-token.ts
import { v4 as uuid } from 'uuid';

const CART_TOKEN_KEY = "cartToken";

export const getOrCreateCartToken = (): string => {
    if (typeof window === "undefined") return ""; // SSR guard

    let token = localStorage.getItem(CART_TOKEN_KEY);
    if (!token) {
        token = uuid();
        localStorage.setItem(CART_TOKEN_KEY, token);
    }
    return token;
};

export const clearCartToken = () => {
    if (typeof window !== "undefined") {
        localStorage.removeItem(CART_TOKEN_KEY);
    }
};
