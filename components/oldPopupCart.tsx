import Image from "next/image";
import Button from "@/components/Button";
import Counter from "@/components/Counter";
import formatCurrency from "@/utils/FormatCurrency";
import FormatSizes from "@/utils/FormatSizes";
import {useRouter} from "next/navigation";
import React, {useCallback} from "react";
import {CartType} from "@/types/cart";
import getUserCart from "@/components/getUserCart.";


interface CartProps {
    cart : CartType;
    isOpen: boolean;
    onClose: () => void;
}


const Cart:React.FC<CartProps> =  (isOpen, onClose) => {
    const router = useRouter();


    /* const handleQuantityChange = useCallback(async (cartItemId: number, newQuantity: number) => {
         try {
             const response = await fetch('/api/cart/items/quantity', {
                 method: 'PUT',
                 headers: {
                     'Content-Type': 'application/json',
                 },
                 body: JSON.stringify({ cartItemId, quantity: newQuantity }),
             });

             if (response.ok) {
                 const updatedCartData = await response.json();
                 onAddToCart(updatedCartData);
             } else {
                 console.error('Failed to update cart item quantity');
             }
         } catch (error) {
             console.error('Error updating cart item quantity:', error);
         }
     }, [onAddToCart]);

     const handleRemoveItem = useCallback(async (cartItemId: number) => {
         try {
             const response = await fetch(`/api/cart/items/${cartItemId}`, {
                 method: 'DELETE',
             });

             if (response.ok) {
                 const updatedCartData = await response.json();
                 onAddToCart(updatedCartData);
             } else {
                 console.error('Failed to remove item from cart');
             }
         } catch (error) {
             console.error('Error removing item from cart:', error);
         }
     }, [onAddToCart]);

     if (!isOpen || !cart) return null;

     const totalPrice = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);*/

    return (
        <div onClick={onClose} className="fixed inset-0 flex items-center justify-end bg-black/30 z-50">
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-[400px] h-full bg-text_beige shadow-lg p-4 flex flex-col"
            >
                <button
                    onClick={onClose}
                    style={{top: "16px", right: "12px"}}
                    className="absolute w-6 h-6 bg-text_green hover:bg-text_beige
                               rounded-full text-text_beige hover:text-text_green flex items-center
                               justify-center transition-colors"
                >
                    ✕
                </button>

                {cart.items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full">
                        <p>Your cart is empty</p>
                    </div>
                ) : (
                    <>
                        <h2 className="text-xl font-bold mb-4">Cart</h2>
                        <div className="flex flex-col gap-4">
                            {cart.items.map((item) => (
                                <div key={item.id} className="flex flex-col items-center gap-4">
                                    <div className="flex flex-row items-start w-full gap-4">
                                        <Image
                                            src={item.product.image}
                                            alt={item.product.name}
                                            width={36}
                                            height={36}
                                            className="rounded-md object-cover"
                                        />
                                        <div className="flex flex-row gap-4">
                                            <p className="text-[12px] font-bold">{item.product.name}</p>
                                            <p className="text-[12px]">{FormatSizes(item.product.sizes)}</p>
                                            <p className="text-[12px]">{item.product.colors.join(", ")}</p>
                                            <button
                                                {/*onClick = {() => handleRemoveItem(item.id)}*/}
                                                className="text-[12px] text-red-600"
                                            >
                                                x
                                            </button>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Counter
                                                className="w-[48px] h-4 text-[10px] border border-text_green opacity-80 justify-between p-1"
                                                initialQuantity={item.quantity}
                                                {/*onQuantityChange = {(newQuantity) => handleQuantityChange(item.id, newQuantity)}*/}
                                            />
                                            <p className="text-[10px] font-semibold">
                                                {formatCurrency(Number(item.product.price) * item.quantity)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{left: "30%"}} className="absolute flex flex-col bottom-0">
                            <p className="text-lg font-semibold">Total: {formatCurrency(totalPrice)}</p>
                            <Button onClick={() => router.push("/cart")}
                                    className="border border-text_green font-bold mt-2 w-full p-1">Go To Cart</Button>
                            <Button className="main_button mt-2 w-full">Go To Checkout</Button>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
};

export default Cart;