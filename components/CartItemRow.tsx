"use client"
import React from "react";
import Image from "next/image";
import FormatSizes from "@/utils/FormatSizes";
import formatCurrency from "@/utils/FormatCurrency";
import {Product} from "@/types/cart";
import {deleteCartItem} from "@/app/actions";

interface CartItemRowProps {
    product: Product;
    quantity: number;
}

const CartItemRow: React.FC<CartItemRowProps> = ({ product, quantity }) => {
    const handleDeleteItem = async () => {
        await deleteCartItem(product.id);
        console.log(product);
    };
  return (
      <div className="flex flex-row items-start w-full gap-4 justify-between pl-4">
          <div className="flex flex-row gap-2">
              <button onClick={() => {
                  handleDeleteItem();
                  console.log("clicked");
              }}  className="text-[12px]">x</button>
              <Image src={product.image} alt={product.name} width={36} height={36} className="object-cover"/>
              <p className="text-[16px] font-bold">{product.name} - </p>
              <p className="text-[16px]">{FormatSizes(product.sizes)}</p>
              <p className="text-[16px]">{product.colors}</p>
          </div>
          <div className="flex flex-row gap-4">
              <p className="text-[16px] w-[146px]">{formatCurrency(Number(product.price))}</p>
              <p className="w-[54px] text-[16px]">{quantity}</p>
              <p className="text-[16px] pr-4">{formatCurrency(Number(product.price) * quantity)}</p>
          </div>
      </div>
  )

};

export default CartItemRow;
