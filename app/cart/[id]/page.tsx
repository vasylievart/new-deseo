
import React from "react";
import CartItemRow from "@/components/CartItemRow";
import {prisma} from "@/lib/prisma";
import CartSummary from "@/components/CartSummary";




const CartPage =  async ({params} : {params: {id: string} }) => {
    const {id} = await params;
    const cart = await prisma.cart.findUnique({
        where: { id: parseInt(id)},
        include: {
            items: {
                include:{
                    product: true,
                }
            }
        }
    });
    console.log(cart);

    if (!cart) {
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
                    <div>
                        {cart.items.length > 0 ? (
                            <div>
                                {cart.items.map((cartItem) =>
                                    <CartItemRow
                                        key={cartItem.id}
                                        product={cartItem.product}
                                        quantity={cartItem.quantity}
                                    />
                                )}
                            </div>
                        ) : (
                            <p>Your cart is empty.</p>
                        )}
                    </div>
                </div>
                <CartSummary subtotal={25} shipping={8}/>
            </div>
        </div>
    );
}

export default CartPage;