import {Cart, CartItem, Category, Collection, Material} from "@prisma/client";

export type ProductItem = {
    id: number;
    name: string;
    image: string;
    quantity: number;
    sizes: {
        available: boolean;
        sizeId: number;
        itemId: number;
        size: {
            id: number;
            value: number;
        }
    }[];
    materials: {
        available: boolean;
        materialId: number;
        itemId: number;
        material: {
            id: number;
            name: string;
        };
    }[];
    colors: {
        available: boolean;
        colorId: number;
        itemId: number;
        color: {
            id: number;
            name: string;
        };
    }[];
    price: number;
    salePrice: number;
}

export type ProductType  = {
    id: number;
    name: string;
    image: string;
    backgroundImage: string;
    isOnSale: boolean;
    items: ProductItem[];
    category: Category;
    collection: Collection;
    createdAt: Date;
}

export type CartItemDTO = CartItem & {
    productItem: ProductItem & {
        product: ProductType;
    };
};

export interface CartDTO extends Cart {
    items: CartItemDTO[]
}

export interface CreateCartItemValues {
    productId: number;
    productItemId: number;
    quantity: number;
    sizeId?: number;
    size?: {
        id: number;
        value: number;
    }
    colorId?: number;
    color? : {
        id: number;
        name: string;
    }
    materialId?: number;
    materials: Material[];
}
