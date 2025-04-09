"use server"

import {notFound} from "next/navigation";
import {prisma} from "@/lib/prisma";

export default async function getUserCart ({ params }: { params: Promise<{ id: string }> }){
    const {id} = await params;
    const cart = await prisma.cart.findUnique({

        where: { id: parseInt(id)},
        include: {
            items: {
                include: {
                    product: true,
                },
            },
        },
    });
    console.log(cart);

    if (!cart) {
        notFound();
    }

    return cart;
}

