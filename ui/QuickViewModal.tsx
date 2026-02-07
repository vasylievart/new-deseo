import React, { useEffect, useState } from "react";
import Image from "next/image";
import formatCurrency from "@/utils/FormatCurrency";
import Button from "@/components/Button";
import Counter from "@/components/Counter";
import { Material, Product} from "@prisma/client";
import { useCartStore } from "@/store/cart";
import Checkbox from "@/components/Checkbox";
import formatSizes from "@/utils/FormatSizes";

interface QuickViewModalProps {
    product: Product & { items: ProductItem[] };
    isOpen: boolean;
    onClose: () => void;
}

type ProductItem = {
    id: number;
    price: number;
    salePrice: number;
    quantity?: number;
    sizes: {
        available: boolean;
        sizeId: number;
        itemId: number;
        size: {
            id: number;
            value?: number;
        }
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
    materials: {
        available: boolean;
        materialId: number;
        itemId: number;
        material: Material;
    }[];
};

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose }) => {
    const { addCartItem } = useCartStore();
    const [localItems, setLocalItems] = useState<ProductItem[]>([]);
    const [selectedSizeId, setSelectedSizeId] = useState<number | null>(null);
    const [selectedSizeValue, setSelectedSizeValue] = useState<number | undefined>(undefined);
    const [selectedColorId, setSelectedColorId] = useState<number | null>(null);
    const [selectedColorName, setSelectedColorName] = useState<string | undefined>(undefined);
    const [itemMaterials, setItemMaterials] = useState<Material[]>([]);


    useEffect(() => {
        if (isOpen) {
            setSelectedColorId(null);
            setSelectedSizeId(null);
            setSelectedSizeValue(undefined);
            setSelectedColorName(undefined);

            const itemsWithQuantities = product.items.map(item => ({
                ...item,
                quantity: 1
            }));
            setLocalItems(itemsWithQuantities);
        }
    }, [isOpen, product.items]);

    const handleQuantityChange = (id: number, newQuantity: number) => {
        setLocalItems(prev =>
            prev.map(item =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const handleAddToCart = () => {
        const matchingItem = localItems.find(item => {
            const hasColor = item.colors.some(c => c.colorId === selectedColorId && c.available);
            const hasSize = item.sizes.some(s => s.sizeId === selectedSizeId && s.available );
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
            size:{
                id: selectedSizeId!,
                value: selectedSizeValue!,
            },
            color:{
                id: selectedColorId!,
                name: selectedColorName!,
            },
            materials: itemMaterials,
        });
        onClose();
    };



    if (!isOpen || !product) return null;

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-[910px] h-[446px] bg-text_beige shadow-lg"
            >
                <Button
                    onClick={onClose}
                    className="absolute w-8 h-8 bg-text_green hover:bg-text_beige rounded-full text-text_beige hover:text-text_green flex justify-center items-center text-xs"
                    style={{ top: "-16px", right: "-16px" }}
                >
                    ✕
                </Button>
                <div className="flex flex-row">
                    <div className="relative w-[436px] h-[446px] overflow-hidden rounded-md cursor-zoom-in">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="flex-1 flex-col ml-4 p-4 overflow-y-auto">
                        <h3 className="text-[24px] font-bold mb-2">{product.name}</h3>

                        {localItems.map(item => (
                            <div key={item.id} className="mb-6">
                                <p className="text-xl font-semibold mb-4">
                                    {formatCurrency(item.salePrice || item.price)}
                                </p>

                                <div className="text-sm mb-1">
                                    <span className="font-bold">Materials: </span>
                                    {item.materials.map((m) => m.material.name).join(', ')}
                                </div>

                                <div className="text-sm mb-1">
                                    <span className="font-bold">Sizes: </span>
                                    <div className="flex flex-wrap gap-2">
                                        {item.sizes.map((s) => (
                                            <Checkbox
                                                key={s.sizeId}
                                                label={formatSizes(Number(s.size.value))}
                                                checked={selectedSizeId === s.size.id}
                                                onChange={() => {
                                                    setSelectedSizeId(s.size.id);
                                                    setSelectedSizeValue(s.size.value);
                                                }}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="text-sm mb-4">
                                    <span className="font-bold">Colors: </span>
                                    <div className="flex flex-wrap gap-2">
                                        {item.colors.map((c) => (
                                            <Checkbox
                                                key={c.colorId}
                                                label={c.color.name}
                                                checked={selectedColorId === c.colorId}
                                                onChange={() => {
                                                    setSelectedColorId(c.colorId);
                                                    setSelectedColorName(c.color.name)
                                                }}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-4 mb-6 items-center">
                                    <Counter
                                        className="mr-6"
                                        initialQuantity={item.quantity ?? 1}
                                        onChange={(qty) => handleQuantityChange(item.id, qty)}
                                    />
                                    <Button
                                        onClick={handleAddToCart}
                                        disabled={!item}
                                        className="main_button"
                                    >
                                        Add To Cart
                                    </Button>
                                </div>
                            </div>
                        ))}

                        <div>
                            <h3 className="text-[10px]">Categories: <a>rings</a>, <a>jewelry</a></h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickViewModal;




