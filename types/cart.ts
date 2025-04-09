import {Decimal} from "@prisma/client/runtime/binary";

export type Product = {
    id: number;
    name: string;
    price: Decimal;
    image: string;
    backgroundImage?: string | null;
    description: string;
    categories: string[];
    materials: string[];
    sizes: number[];
    colors: string[];
    createdAt: Date;
};

export type CartItem = {
    id: number;
    productId: number;
    quantity: number;
    product: Product;
};

export type Cart  = {
    id: number;
    createdAt?: Date;
    items: CartItem[];
};

export type  CartType = Cart;
