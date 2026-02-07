import {CartDTO} from "@/app/servies/dto/cart.dto";
import {calcCartItemTotalPrice} from "@/lib/calculate-cart-item-total-amount";
import {Color, Material, Size} from "@prisma/client";



export type CartStateItem = {
    id: number;
    quantity: number;
    name: string;
    image: string;
    price: number;
    salePrice?: number;
    disabled?: boolean;
    sizeId: number;
    sizes: {
        available: boolean;
        sizeId: number;
        itemId: number;
        size: Size
    }[];
    materials: {
        available: boolean;
        materialId: number;
        itemId: number;
        material: Material;
    }[];
    colorId: number;
    colors: {
        available: boolean;
        colorId: number;
        itemId: number;
        color: {
            id: number;
            name: string;
        }
    }[];
}

interface ReturnProps {
    items: CartStateItem[];
    totalAmount: number;
}

export const getCartDetails = (data: CartDTO): ReturnProps => {
    const items = data.items.map((item) => ({
        id:item.id,
        quantity: item.quantity,
        name: item.productItem.product.name,
        image: item.productItem.product.image,
        price: calcCartItemTotalPrice(item),
        salePrice: calcCartItemTotalPrice(item),
        sizes: item.productItem.sizes,
        sizeId: item.sizeId,
        materials: item.productItem.materials,
        colorId: item.colorId,
        colors: item.productItem.colors,
        disabled: false,
    })) as CartStateItem[];

    return {
        items,
        totalAmount: data.totalAmount,
    };
};