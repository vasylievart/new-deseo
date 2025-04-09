import React from 'react';
import {Check, ClockArrowUp, X} from "lucide-react";
import Image from "next/image";
import FormatSizes from "@/utils/FormatSizes";
import formatCurrency from "@/utils/FormatCurrency";

type Order = {
    status: "success"| "canceled" | "pending";
    image: string;
    name: string;
    sizes: number[];
    color: string;
    price: number;
}

interface DashboardProps {
    products: Order[];
}


const DashboardTable: React.FC<DashboardProps> = ({products}) => {
    return (
        <div className="flex flex-col w-full h-[200px]">
            <div className="flex flex-row text-[10px] justify-between border border-text_green px-4 mb-1">
                <span className="w-[24px]">Status</span>
                <span className="w-[36px]">Photo</span>
                <span className="w-[160px]">Name</span>
                <span className="w-[160px]">Price</span>
            </div>
            {products.map((product, index) => (
                <li key={index} className="w-full h-[40px] flex flex-row justify-between px-4 mb-1">
                        {product.status === "success" ? (
                            <Check className="w-6 h-6 text-green-700"/>
                        ) : product.status === "pending" ? (
                            <ClockArrowUp className="w-6 h-6 text-yellow-600" />
                        ) : ( <X className="w-6 h-6 text-red-700" />
                        )}

                        <Image src={product.image} alt={product.name} width={36} height={48}/>
                        <p className="text-[12px] w-[160px]">{product.name} - {FormatSizes(product.sizes)}, {product.color}</p>
                        <p className="text-[12px] w-[160px]">{formatCurrency(product.price)}</p>

                </li>
            ))}

        </div>
    );
};

export default DashboardTable;