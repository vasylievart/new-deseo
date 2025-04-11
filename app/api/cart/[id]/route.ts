import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    request: NextRequest,
    {params}: {params: {id:string}}
) {
    const {id} = await params;

    const cartId = parseInt(id);

    if (isNaN(cartId)) {
        return NextResponse.json({ error: "Invalid cartId" }, { status: 400 });
    }

    try {
        const cart = await prisma.cart.findUnique({
            where: { id: cartId },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
            },
        });

        if (!cart) {
            return NextResponse.json({ error: "Cart not found" }, { status: 404 });
        }

        return NextResponse.json(cart);
    } catch (error) {
        console.error("Error fetching cart:", error);
        return NextResponse.json({ error: "Failed to fetch cart" }, { status: 500 });
    }
}

