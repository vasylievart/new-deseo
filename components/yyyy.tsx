import React from "react";
import Image from "next/image";
import FormatSizes from "@/utils/FormatSizes";
import formatCurrency from "@/utils/FormatCurrency";
import Button from "@/components/Button";

type Cart = {
    image: string;
    name: string;
    sizes: number[];
    color: string;
    price: number;
    quantity: number;
};

interface CartProps {
    products: Cart[];
}

const Page = () => {

    const products = [
        {
            name: "Beautiful Ring",
            price: 25.00,
            image: "/ring-1.png",
            sizes: [17],
            color: "white",
            quantity: 1,
        },
        {
            name: "Beautiful Ring",
            price: 25.00,
            image: "/ring-1.png",
            sizes: [17],
            color: "white",
            quantity: 2,
        },
    ];

    const subtotalArray = products.map((product) => product.price * product.quantity);
    const subtotal = subtotalArray.reduce((acc, price) => acc + price, 0);
    const formattedSubtotal = formatCurrency(subtotal);

    const shipping = 7.5;



    return (
        <div className="flex flex-col px-40 justify-center">
            <p className="flex justify-center text-[32px] font-bold mb-4">Cart</p>
            <div className="flex flex-row w-[1200px] gap-4">
                <div className="w-[680px] h-[300px] flex flex-col">
                    <div
                        className="flex flex-row text-[16px] border-b-[1px] border-text_green justify-between px-6 mb-4">
                        <p className="w-[280px] ">Product</p>
                        <p className="pl-[52px] w-[160px]">Price</p>
                        <p>Quantity</p>
                        <p>Subtotal</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        {products.map((product, index) => (
                            <div key={index} className="flex flex-row items-start w-full gap-4 justify-between pl-4">
                                <div className="flex flex-row gap-2">
                                    <div className="flex items-center">
                                        <button className="text-[12px]">x</button>
                                    </div>
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        width={36}
                                        height={36}
                                        className="object-cover"
                                    />
                                    <p className="text-[16px] font-bold">{product.name} - </p>
                                    <p className="text-[16px]">{FormatSizes(product.sizes)}</p>
                                    <p className="text-[16px]">{product.color}</p>
                                </div>

                                <div className="flex flex-row gap-4">
                                    <p className="text-[16px] w-[146px]">{formatCurrency(product.price)}</p>
                                    <p className="w-[54px] text-[16px]">{product.quantity}</p>
                                    <p className="text-[16px] pr-4">{formatCurrency(product.price * product.quantity)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="w-[420px] h-[240px] flex flex-col gap-2 border border-text_green px-4">
                    <h1 className="flex flex-row justify-center text-[24px] font-semibold">Cart Total</h1>
                    <span
                        className="flex flex-row justify-between">
                            Subtotal:
                            <span>{formattedSubtotal}</span>
                        </span>
                    <span
                        className="flex flex-row justify-between">
                            Shipping: <span>{formatCurrency(shipping)}</span>
                        </span>
                    <span
                        className="flex flex-row justify-between text-[10px] mb-4 border-b-[1px] border-text_green">
                            <input
                                type="text"
                                placeholder="Coupon number"
                                className="flex-1 text-[12px] py-1 border-none outline-none bg-transparent"
                            />
                            <button>Apply coupon</button>
                        </span>
                    <span className="flex flex-row justify-between">
                            Total:
                            <span>{formatCurrency(subtotal + shipping)}</span>
                        </span>
                    <Button className="main_button">CHECKOUT</Button>
                </div>
            </div>
        </div>
    );
};

export default Page;