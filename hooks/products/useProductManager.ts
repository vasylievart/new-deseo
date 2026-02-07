import { useEffect, useState } from "react";
import { Material } from "@prisma/client";
import { useCartStore } from "@/store/cart";

export type ProductItem = {
    id: number;
    name: string;
    image: string;
    quantity: number;
    description: string;
    sizeId: number;
    sizes: {
        available: boolean;
        sizeId: number;
        itemId: number;
        size: {
            id: number;
            value: number;
        };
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
    colorId: number;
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
};

export type ProductType = {
    id: number;
    name: string;
    image: string;
    backgroundImage: string;
    isOnSale: boolean;
    items: ProductItem[];
};

export function useProductManager(product: ProductType | null, resetOnChange = false) {
    const { addCartItem } = useCartStore();

    const [localItems, setLocalItems] = useState<ProductItem[]>([]);
    const [selectedSizeId, setSelectedSizeId] = useState<number | null>(null);
    const [selectedSizeValue, setSelectedSizeValue] = useState<number | undefined>(undefined);
    const [selectedColorId, setSelectedColorId] = useState<number | null>(null);
    const [selectedColorName, setSelectedColorName] = useState<string | undefined>(undefined);
    const [itemMaterials, setItemMaterials] = useState<Material[]>([]);

    useEffect(() => {
        if (!product) return;

        const itemsWithQuantities = product.items.map((item) => ({
            ...item,
            quantity: 1,
        }));

        setLocalItems(itemsWithQuantities);

        if (resetOnChange) {
            setSelectedColorId(null);
            setSelectedSizeId(null);
            setSelectedSizeValue(undefined);
            setSelectedColorName(undefined);
            setItemMaterials([]);
        }
    }, [product, resetOnChange]);

    const handleQuantityChange = (id: number, newQuantity: number) => {
        setLocalItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
        );
    };

    const handleAddToCart = () => {
        if (!product) return;

        const matchingItem = localItems.find((item) => {
            const hasColor = item.colors.some((c) => c.colorId === selectedColorId && c.available);
            const hasSize = item.sizes.some((s) => s.sizeId === selectedSizeId && s.available);
            return hasColor && hasSize;
        });

        if (!matchingItem) {
            alert("Please select valid options for this product.");
            return;
        }

        addCartItem({
            productId: product.id,
            productItemId: matchingItem.id,
            quantity: matchingItem.quantity ?? 1,
            colorId: selectedColorId!,
            sizeId: selectedSizeId!,
            size: {
                id: selectedSizeId!,
                value: selectedSizeValue!,
            },
            color: {
                id: selectedColorId!,
                name: selectedColorName!,
            },
            materials: itemMaterials,
        });
    };

    return {
        localItems,
        selectedSizeId,
        selectedSizeValue,
        selectedColorId,
        selectedColorName,
        itemMaterials,
        setSelectedSizeId,
        setSelectedSizeValue,
        setSelectedColorId,
        setSelectedColorName,
        setItemMaterials,
        handleQuantityChange,
        handleAddToCart,
    };
}



