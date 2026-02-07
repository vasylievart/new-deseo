import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { v4 as uuid } from 'uuid';
import {useSession} from "next-auth/react";

export async function getOrCreateCart() {
    const session = await useSession();
    const userId = session?.user?.id;
    const cookieStore = cookies();
    const guestToken = cookieStore.get("cartToken")?.value;

    if (userId) {
        let cart = await prisma.cart.findUnique({ where: { userId } });

        // Migrate guest cart to user if it exists
        if (!cart && guestToken) {
            const guestCart = await prisma.cart.findUnique({ where: { token: guestToken } });
            if (guestCart && !guestCart.userId) {
                cart = await prisma.cart.update({
                    where: { token: guestToken },
                    data: {
                        userId,
                    }
                });
            }
        }

        if (!cart) {
            cart = await prisma.cart.create({
                data: {
                    userId,
                    token: uuid(), // Optional
                },
            });
        }

        return cart;
    }

    // Guest: fetch or create by token
    if (guestToken) {
        const guestCart = await prisma.cart.findUnique({ where: { token: guestToken } });
        if (guestCart) return guestCart;
    }

    // Create new guest cart
    const newToken = uuid();
    cookieStore.set("cartToken", newToken); // Optional: if using cookies instead of localStorage
    return await prisma.cart.create({
        data: {
            token: newToken,
        },
    });
}
