import { useMemo, useState } from "react";
import { Color, Material, Size } from "@prisma/client";
import { FilterObject } from "@/utils/filterComponent";
import {useSearchParams} from "next/navigation";

type ProductItem = {
    sizes: Size[];
    materials: Material[];
    colors: Color[];
    price: number;
    salePrice?: number;
};

type ProductType = {
    id: number;
    name: string;
    image: string;
    backgroundImage: string;
    isOnSale: boolean;
    items: ProductItem[];
};

export function useProductFilter(products: ProductType[]) {
    const params = useSearchParams();
    const color = params.get("color");

    const allColors = products.filter(product => {
        let productItem = product.items.filter(item => {
            let itemColor = item.colors.some(c => c.name)
        })
    })

    return allColors;
}



