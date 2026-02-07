"use client";

import Image from "next/image";
import formatCurrency from "@/utils/FormatCurrency";
import Counter from "@/components/Counter";
import Button from "@/components/Button";
import AdditionalBlock from "@/ui/AdditionalBlock";
import {Collection, Review} from "@prisma/client";
import React, {useEffect, useState} from "react";
import {useParams} from "next/navigation";
import formatSizes from "@/utils/FormatSizes";
import Checkbox from "@/components/Checkbox";
import {useProductManager} from "@/hooks/products/useProductManager";

type ReviewType = {
    id: number;
    rating: number;
    comment: string;
    productId: number;
    user: {
        fullName: string;
        email: string;
    };
    userId: number;
    createdAt: Date;
}

export type ProductType  = {
    id: number;
    name: string;
    image: string;
    backgroundImage: string;
    isOnSale: boolean;
    items: ProductItem[];
    category: {
        id: number;
        name: string;
    };
    collection: Collection;
    createdAt: Date;
    sizeId: number;
    Review: ReviewType;
}

export type ProductItem = {
    id: number;
    name: string;
    image: string;
    quantity: number;
    description: string;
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
    salePrice: number;
}


const Page = () => {
    const [product, setProduct] = useState<ProductType | null>(null);
    const params = useParams();
    const id = params.id;

    useEffect(() => {
        async function getProductById() {
            const res = await fetch(`/api/products/product/${id}`);
            const data = await res.json();
            console.log("Get data",data)
            setProduct(data)
        }
        getProductById();
    },[id]);

    const {
        localItems,
        selectedSizeId,
        selectedColorId,
        setSelectedSizeId,
        setSelectedSizeValue,
        setSelectedColorId,
        setSelectedColorName,
        handleQuantityChange,
        handleAddToCart
    } = useProductManager(product);

    if(!product) return <div>Loading...</div>




    return (
        <div className="w-full h-full px-[60px]">
            <div className="flex flex-row w-full h-[48px] items-start justify-start text-[10px] font-semibold gap-2">
                <a href={"/"}>Home</a>
                <a href={`/jewelry/products?category=${product.category}`}></a>
                <a href={`/jewelry/rings/${product.name}`}></a>
            </div>
            <div className="flex flex-row w-full h-full mb-[40px] border-b-[1px] border-text_green">
                <div className="flex flex-wrap basis-2/3 gap-2 mb-8">
                    <Image className="col" src={product.image} alt={product.name} width={448} height={622}/>
                    <Image src={product.image} alt={product.name} width={448} height={622}/>
                    <Image src={product.image} alt={product.name} width={448} height={622}/>
                    <Image src={product.image} alt={product.name} width={448} height={622}/>
                </div>
                {localItems.map((item) => (
                    <div key={item.id} className="basis-1/3 gap-2">
                        <h1 className="text-[32px] font-bold">{product.name}</h1>
                        <p className="text-[32px]">{formatCurrency(Number(item.price))}</p>
                        <h3 className="text-[24px]">DETAILS</h3>
                        <h4>Material:</h4>
                        {item.materials.map((m) => (
                            <p key={m.material.id} className="text-[12px]">{m.material.name}</p>
                        ))}

                        {item.sizes.map((s) => (
                            <Checkbox
                                key={s.sizeId}
                                label={formatSizes(Number(s.size.value))}
                                checked={selectedSizeId === s.size.id}
                                onChange={() => {
                                    setSelectedSizeId(s.size.id);
                                    setSelectedSizeValue(s.size.value);
                                }}
                            />
                        ))}
                        {item.colors.map((c) => (
                            <Checkbox
                                key={c.colorId}
                                label={c.color.name}
                                checked={selectedColorId === c.colorId}
                                onChange={() => {
                                    setSelectedColorId(c.colorId);
                                    setSelectedColorName(c.color.name)
                                }}
                            />
                        ))}
                        <div className="flex flex-row gap-4">
                            <Counter className="w-[62px] h-[38px] text-[16px] text-center p-2 justify-between"
                                     initialQuantity={item.quantity ?? 1}
                                     onChange={(qty) => handleQuantityChange(item.id, qty)}/>
                            <Button onClick={handleAddToCart} className="main_button">Add To Card</Button>
                        </div>
                        <span className="text-[12px]">Categories: <a>rings</a>,<a>beads</a></span>
                    </div>
                ))}

            </div>
            {product.items.map((item)=> (
                <AdditionalBlock description={item.description} title={product.name} key={item.id} reviews={product.Review} productId={product.id}/>
            ))}

        </div>
    )
}

export default Page;
