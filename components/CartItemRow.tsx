"use client"
import React from "react";
import Image from "next/image";
import FormatSizes from "@/utils/FormatSizes";
import formatCurrency from "@/utils/FormatCurrency";
import {useCartStore} from "@/store/cart";
import {Category, Collection} from "@prisma/client";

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

export type ProductItem = {
    id: number;
    name: string;
    image: string;
    quantity: number;
    sizeId: number;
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
    salePrice?: number;
}



interface CartItemRowProps {
    item: ProductItem;
}


const CartItemRow: React.FC<CartItemRowProps> = ({item}) => {
    const {removeCartItem} = useCartStore();
    console.log("Items in cart Item row", item);
    const {quantity} = item;
    const matchedSize = item.sizes.find((s) => s.size.id === item.sizeId && s.size.value);
    console.log("matchedSize", matchedSize);
    const currentSizeValue = matchedSize?.size.value;
    const matchedColor = item.colors.find((c) => c.color.id === item.colorId && c.color.name);
    const currentColorName = matchedColor?.color.name;

    const handleDeleteItem = async () => {
        await removeCartItem(item.id);
    };
  return (
      <div className="flex flex-row items-start w-full gap-4 justify-between pl-4">
          <div  className="flex flex-row gap-2">
              <button onClick={() =>
                  handleDeleteItem()
              }  className="text-[12px]">x</button>
              <Image src={item.image} alt={item.name} width={36} height={36} className="object-cover"/>
              <p className="text-[14px] font-bold">{item.name} - </p>
              <p  className="text-[12px]">{FormatSizes(Number(currentSizeValue))}</p>

              <p className="text-[12px]">{currentColorName}</p>
          </div>

          <div className="flex flex-row gap-4">
              <p className="text-[14px] w-[146px]">{formatCurrency(Number(item.price))}</p>
              <p className="w-[54px] text-[14px]">{quantity}</p>
              <p className="text-[14px] pr-4">{formatCurrency(Number(item.price) * quantity)}</p>
          </div>
      </div>
  )

};

export default CartItemRow;
