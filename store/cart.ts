import {CartStateItem, getCartDetails} from "@/lib/get-cart-details";
import {CreateCartItemValues} from "@/app/servies/dto/cart.dto";
import {create} from "zustand/react";
import {Api} from "@/servies/api-client"
import {Material} from "@prisma/client";
export interface CartState {
    loading : boolean;
    error: boolean;
    totalAmount: number;
    items: CartStateItem[];
    orderToken: string | null;
    

    fetchCartItems: () => Promise<void>;

    updateItemQuantity: (id: number, quantity: number) => Promise<void>;

    addCartItem: (values: {
        productId: number;
        productItemId: number;
        quantity: number;
        colorId: number;
        sizeId: number;
        size: { id: number, value: number };
        color: {id: number, name: string};
        materials: Material[];
    }) => Promise<void>;

    removeCartItem: (id: number) => Promise<void>;

    setOrderToken: (token: string) => void;
    clearOrderToken: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
    items: [],
    error: false,
    loading: true,
    totalAmount: 0,
    orderToken: null,

    setOrderToken: (token: string) => set({ orderToken: token }),
    clearOrderToken: () => set({ orderToken: null }),

    fetchCartItems: async () => {
        try {
            set({loading: true, error: false});
            const data = await Api.cart.getCart();
            console.log("Server data",data);
            set(getCartDetails(data));
        } catch (error) {
            console.error(error);
            set({error: true});
        } finally {
            set({loading: false});
        }
    },

    updateItemQuantity: async (id: number, quantity: number) => {
        try {
            set({ loading: true, error: false });
            const data = await Api.cart.updateItemQuantity(id, quantity);
            set(getCartDetails(data));
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set({ loading: false });
        }
    },

    removeCartItem: async (id: number) => {
        try {
            set((state) => ({
                loading: true,
                error: false,
                items: state.items.map((item) => (item.id === id ? { ...item, disabled: true } : item)),
            }));
            const data = await Api.cart.removeCartItem(id);
            set(getCartDetails(data));
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set((state) => ({
                loading: false,
                items: state.items.map((item) => ({ ...item, disabled: false })),
            }));
        }
    },


    addCartItem: async (values: CreateCartItemValues) => {
        try {
            set({ loading: true, error: false });
            const data = await Api.cart.addCartItem(values);
            set(getCartDetails(data));
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set({ loading: false });
        }
    },
}));