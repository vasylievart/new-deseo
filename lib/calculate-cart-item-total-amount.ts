import {CartItemDTO} from "@/app/servies/dto/cart.dto";



export const calcCartItemTotalPrice = (item: CartItemDTO): number => {

    return Number(item.productItem.price) * item.quantity;
};
/*export const calculateCartItemPrice = (item: CartItemDTO): Decimal => {
    const price = new Decimal(item.productItem.price.toString());
    return price.mul(item.quantity);
}*/