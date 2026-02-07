'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Search, ShoppingBag } from 'lucide-react';
import formatCurrency from '@/utils/FormatCurrency';
import QuickViewModal from '@/ui/QuickViewModal';
import { Product, ProductItem } from '@prisma/client';
import { useCartStore } from '@/store/cart';
import toast from 'react-hot-toast';

interface ThumbnailProps {
    product: Product & { items: ProductItem[] };
}

const Thumbnail: React.FC<ThumbnailProps> = ({ product }) => {
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
    const addCartItem  = useCartStore((state => state.addCartItem));

    const handleAddToCart = async () => {
        if (!product.items.length) {
            toast.error('No product items available');
            return;
        }

        const item = product.items[0];

        try {
            await addCartItem({
                productId: product.id,
                productItemId: item.id,
                quantity: 1,
            });

            toast.success(`${product.name} added to cart`);
        } catch (error) {
            console.error(error);
            toast.error('Failed to add product to cart');
        }
    };

    const firstItem = product.items[0];
    const price = firstItem ? formatCurrency(Number(firstItem.price)) : 'N/A';

    return (
        <div key={product.id} className="w-[255px] h-[350px] px-5 pt-4 pb-5">
            <div className="w-[220px] h-[315px] relative group">
                <div className="relative flex items-center justify-center">
                    <Link href={`/jewelry/products/${product.id}`}>
                        <div className="relative w-[220px] h-[245px]">
                            <Image
                                className="w-[220px] h-[245px] thumbnail_bg-image"
                                width={220}
                                height={245}
                                src={product.backgroundImage}
                                alt={product.name}
                            />
                            <Image
                                className="w-[220px] h-[245px] transition-opacity duration-300 group-hover:opacity-0"
                                width={220}
                                height={245}
                                src={product.image}
                                alt={product.name}
                            />
                        </div>
                    </Link>
                    <div className="cart_button-group">
                        <button className="cart_button" onClick={() => setIsQuickViewOpen(true)}>
                            <Search width={16} height={16} />
                        </button>
                        <button className="cart_button">
                            <Heart width={16} height={16} />
                        </button>
                        <button
                            onClick={handleAddToCart}
                            disabled={!firstItem}
                            className="cart_button"
                        >
                            <ShoppingBag width={16} height={16} />
                        </button>
                    </div>
                </div>

                <QuickViewModal
                    product={product}
                    isOpen={isQuickViewOpen}
                    onClose={() => setIsQuickViewOpen(false)}
                />

                <div className="w-[220px] h-[32px] mt-2">
                    <h3 className="text-[16px] font-bold">{product.name}</h3>
                    <p className="text-14px">
                        {firstItem ? price : 'Price not available'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Thumbnail;
