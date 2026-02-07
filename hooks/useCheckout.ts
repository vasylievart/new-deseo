import { useRouter } from "next/navigation";
import {useCartStore} from "@/store/cart";
import {Color, Material, Size} from "@prisma/client";

type ProductItem = {
    id: number;
    name: string;
    quantity: number;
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
    colors: {
        available: boolean;
        colorId: number;
        itemId: number;
        color: Color;
    }[];
    price: number;
    salePrice?: number;
}

export const useCheckout = () => {
    const router = useRouter();
    const {orderToken, setOrderToken} = useCartStore();

    const checkout = async ({items, totalAmount,}: {
        items: ProductItem [];
        totalAmount: number;
    }) => {
        try {
            if (orderToken) {
                router.push(`/checkout?order=${orderToken}`);
                return;
            }
            const res = await fetch("/api/order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ items, totalAmount }),
            });

            if (!res.ok) throw new Error("Failed to create order");
            const data = await res.json();
            setOrderToken(data.token);
            console.log(setOrderToken)

            router.push(`/checkout?order=${data.token}`);
        } catch (error) {
            console.error("Checkout error:", error);
        }
    };

    return { checkout };
};

