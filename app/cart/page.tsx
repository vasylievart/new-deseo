
import React from "react";
import CartItemRow from "@/components/CartItemRow";
//import CartSummary from "@/components/CartSummary";
import getUserCart from "@/components/getUserCart.";
import {prisma} from "@/lib/prisma";




const CartPage =  async ({params} : {params: {id: string}}) => {
    const carts = await prisma.cart.findUnique({
        where: {
            id: Number(params.id),
            },
    });
    console.log(carts);

    if (!carts) {
        return <div>Cart not found</div>;
    }


return (
        <div className="flex flex-col px-40 justify-center">
            <p className="text-center text-[32px] font-bold mb-4">Cart</p>
            <div className="flex flex-row w-[1200px] gap-4">
                <div className="w-[680px] flex flex-col">
                    <div
                        className="flex flex-row text-[16px] border-b-[1px] border-text_green justify-between px-6 mb-4">
                        <p className="w-[280px]">Product</p>
                        <p className="pl-[52px] w-[160px]">Price</p>
                        <p>Quantity</p>
                        <p>Subtotal</p>
                    </div>
                    <div className="flex flex-col gap-2">
                         {cart?.items.map((item) => <CartItemRow key={item.id} item={item}/>)}
                    </div>
                </div>
                {/*<CartSummary subtotal={subtotal} shipping={shippingCost}/>*/}
            </div>
        </div>
    );
}

export default CartPage;
