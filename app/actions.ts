'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

/**
 * Get existing cart or create a new one
 */
export async function getOrCreateCart(cartId?: number) {
    if (cartId) {
        const existingCart = await prisma.cart.findUnique({
            where: { id: cartId },
            include: { items: true }
        });
        if (existingCart) return existingCart;
    }

    const newCart = await prisma.cart.create({
        data: {},
        include: { items: true }
    });

    return newCart;
}

/**
 * Add item to cart or update quantity if item already exists
 */
export async function addOrUpdateCartItem(cartId: number, productId: number, quantity: number = 1) {
    const existingItem = await prisma.cartItem.findFirst({
        where: {
            cartId,
            productId,
        }
    });

    if (existingItem) {
        // Update quantity
        const updatedItem = await prisma.cartItem.update({
            where: { id: existingItem.id },
            data: {
                quantity: existingItem.quantity + quantity,
            }
        });
        revalidatePath('/'); // or cart page
        return updatedItem;
    } else {
        // Add new item
        const newItem = await prisma.cartItem.create({
            data: {
                cartId,
                productId,
                quantity,
            }
        });
        revalidatePath('/');
        return newItem;
    }
}

/**
 * Update quantity of a specific item
 */
export async function updateCartItemQuantity(cartItemId: number, quantity: number) {
    const updated = await prisma.cartItem.update({
        where: { id: cartItemId },
        data: { quantity }
    });
    revalidatePath('/');
    return updated;
}

/**
 * Delete an item from cart
 */
export async function deleteCartItem(cartId: number, productId: number) {
    await prisma.cartItem.findFirst({
        where: {
            id: cartId,
            productId: productId,
        }
    });
    console.log("Cart and product were found:", cartId, productId );
    await prisma.cartItem.delete({
        where: {
            id: cartId,
            productId: productId,
        },
    });
    console.log("Deleted cart:", cartId, productId);

    revalidatePath('/');
}
