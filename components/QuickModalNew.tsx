import React from "react";
import Image from "next/image";
import formatCurrency from "@/utils/FormatCurrency";
import FormatSizes from "@/utils/FormatSizes";
import Button from "@/components/Button";
import Counter from "@/components/Counter";

type Ring = {
    id: number;
    name: string;
    price: number;
    image: string;
    backgroundImage: string;
    materials: string[];
    sizes: number[];
    colors: string[];
    createdAt: string;
};

interface QuickViewModalProps {
    product: Ring;
    isOpen: boolean;
    onClose: () => void;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose }) => {
    if (!isOpen || !product) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center  z-50">
            <div className="relative w-[910px] h-[446px] bg-text_beige shadow-lg p-5 rounded-lg">
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 w-8 h-8 bg-text_green hover:bg-text_beige
                               rounded-full text-text_beige hover:text-text_green flex items-center justify-center
                               transition-colors"
                >
                    ✕
                </button>

                {/* Modal Content */}
                <div className="flex flex-row">
                    {/* Product Image */}
                    <div className="w-[436px] h-[448px]">
                        <Image
                            src={product.image}
                            alt={product.name}
                            width={436}
                            height={448}
                            className="rounded-md object-cover"
                        />
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col ml-4 p-4 w-full">
                        <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                        <p className="text-xl font-semibold mb-4">{formatCurrency(product.price)}</p>

                        {/* Details Section */}
                        <div className="mb-6">
                            <h2 className="text-lg font-bold mb-2">DETAILS:</h2>
                            <p className="text-sm mb-1">
                                <span className="font-bold">Materials: </span>
                                {product.materials.join(", ")}
                            </p>
                            <p className="text-sm mb-1">
                                <span className="font-bold">Sizes: </span>
                                {FormatSizes(product.sizes)}
                            </p>
                            <p className="text-sm mb-4">
                                <span className="font-bold">Color: </span>
                                {product.colors.join(", ")}
                            </p>
                        </div>

                        {/* Add to Cart & Counter */}
                        <div className="flex flex-row items-center gap-4">
                            <Counter />
                            <Button className="main_button">Add To Cart</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickViewModal;