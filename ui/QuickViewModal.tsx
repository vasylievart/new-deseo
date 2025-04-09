import React from "react";
import Image from "next/image";
import formatCurrency from "@/utils/FormatCurrency";
import FormatSizes from "@/utils/FormatSizes";
import Button from "@/components/Button";
import Counter from "@/components/Counter";



type Ring = {
    id: number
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
        <div
            onClick={onClose}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-[910px] h-[446px] bg-text_beige shadow-lg"
            >
                <Button
                    onClick={onClose}
                    className="absolute w-8 h-8 bg-text_green hover:bg-text_beige rounded-full text-text_beige hover:text-text_green flex justify-center items-center text-xs" // Adjusted size and text size
                    style={{top: "-16px", right: "-16px"}}
                >
                    ✕
                </Button>
                <div className="flex flex-row">
                    <div
                        className="relative w-[436px] h-[446px] overflow-hidden rounded-md cursor-zoom-in" // Added cursor
                    >
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="flex-1 flex-col ml-4 p-4">
                        <h3 className="text-[24px] font-bold mb-2">{product.name}</h3>
                        <p className="text-xl font-semibold mb-4">{formatCurrency(product.price)}</p>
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
                        <div className="flex gap-4 mb-6">
                            <Counter className="mr-6" />
                            <Button className="main_button ml-8">Add To Cart</Button>
                        </div>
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




