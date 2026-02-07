'use client';


import React from 'react';
import {ProductWithRelations} from "@/types/product";
import {useCartStore} from "@/store/cart";
import toast from "react-hot-toast";
import {ChooseProductForm} from "@/components/product-form";
import FormatCurrency from "@/utils/FormatCurrency";




interface Props {
    product: ProductWithRelations;
    onSubmit?: VoidFunction;
}

export const ProductForm: React.FC<Props> = ({ product, onSubmit: _onSubmit }) => {
    const addCartItem = useCartStore((state) => state.addCartItem);

    if (!product.items || product.items.length === 0) {
        return <div>No product items found</div>
    }
    const firstItem = product.items[0];


    const onSubmit = async (productItemId?: number) => {
        try {
            const itemId = productItemId ?? firstItem.id;

            await addCartItem({
                productId: product.id,
                productItemId: itemId,
                quantity: 1,
            })

            toast.success(product.name + ' add to cart');

            _onSubmit?.();
        } catch (err) {
            toast.error('Не удалось добавить товар в корзину');
            console.error(err);
        }
    };

        return (
            <ChooseProductForm
                image={product.image}
                name={product.name}
                onSubmit={onSubmit}
                price={FormatCurrency(Number(firstItem.price))}
            />
        );
};