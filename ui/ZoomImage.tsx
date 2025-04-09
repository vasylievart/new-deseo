import React, {useState} from "react";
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
    bigImage: string;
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
        <div onMouseDown={onClose}
             className="fixed inset-0 flex items-center justify-center  z-50">
            <div onMouseDown={(e) => e.stopPropagation()}
                 className="relative w-[910px] h-[446px] bg-text_beige shadow-lg">
                <Button onClick={onClose}
                        style={{top: "-16px", right: "-16px"}}
                        className="absolute w-8 h-8 bg-text_green hover:bg-text_beige
                        text-text_beige hover:text-text_green rounded-full
                        flex justify-center items-center">
                    X
                </Button>
                <div className="flex flex-row">
                    <div className="relative w-[436px] h-[446px] overflow-hidden">
                        <Image
                            src={product.bigImage}
                            alt={product.name}
                            fill
                            className="object-cover w-full h-full"
                        />

                    </div>
                </div>
            </div>
        </div>
    )
}

export default QuickViewModal;

