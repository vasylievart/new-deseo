import React, {useState} from 'react';
import Image from "next/image";
import {Heart, Search, ShoppingBag} from "lucide-react";
import formatCurrency from "@/utils/FormatCurrency";
import QuickViewModal from "@/ui/QuickViewModal";
import Link from "next/link";


interface Ring  {
    id: number;
    name: string;
    price: number;
    image: string;
    backgroundImage: string;
    materials: string[];
    sizes: number[];
    colors: string[];
    createdAt: string;
}

type ThumbnailProps = {
    product: Ring;
    cartId: number | null;
    onAddToCart?: () => void;
}



const Thumbnail: React.FC<ThumbnailProps> = ({product, cartId, onAddToCart} ) => {
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

    const handleAddToCart = async (productId: number) => {
        if (!cartId) {
            console.warn("Cart ID not available yet.");
            return;
        }
        try {
            const response = await fetch('/api/cart/items', { // Your new API endpoint
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ cartId, productId}),
            });
            console.log("Response from Api add items", response);

            if (response.ok) {
                const data = await response.json();
                console.log("Product added to cart:", data);
                if (onAddToCart){
                    onAddToCart();
                }
            } else {
                const errorData = await response.json(); // Assuming your API returns the existing item
                console.error("Failed to add product to cart:", errorData);
            }
        } catch (error) {
            console.error("Error adding product to cart:", error);
        }
    };

    return (
        <div className="w-[255px] h-[350px] px-5 pt-4 pb-5">
            <div className="w-[220px] h-[315px] relative group">
                <div className="relative flex items-center justify-center">
                    <Link href={`/jewelry/products/${product.id}`}>
                        <div className="relative w-[220px] h-[245px]">
                            <Image
                                className="w-[220px] h-[245px] thumbnail_bg-image"
                                width={220}
                                height={245}
                                src={product.backgroundImage}
                                alt={product.name}/>

                            <Image
                                className="w-[220px] h-[245px] transition-opacity duration-300 group-hover:opacity-0"
                                width={220}
                                height={245}
                                src={product.image}
                                alt={product.name}/>
                        </div>
                    </Link>
                    <div className="cart_button-group">
                        <button className="cart_button" onClick={() => setIsQuickViewOpen(true)}><Search width={16} height={16}/></button>
                        <a className="cart_button"><Heart width={16} height={16}/></a>
                        <button onClick={() => handleAddToCart(product.id)} className="cart_button"><ShoppingBag width={16} height={16}/></button>
                    </div>
                </div>
                <QuickViewModal product={product} isOpen={isQuickViewOpen} onClose={() => setIsQuickViewOpen(false)}/>
                <div className="w-[220px] h-[32px] mt-2">
                    <h3 className="text-[16px] font-bold">{product.name}</h3>
                    <p className="text-14px">{formatCurrency(product.price)}</p>
                </div>
            </div>
        </div>
    );
};

export default Thumbnail;