import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
    const cartItem = await prisma.product.findMany();
    return NextResponse.json(cartItem);
}

export async function POST(req: NextRequest) {
    try {
        const {
            id,
            cartId,
            productId,
            quantity,
            cart,
            product,
        } = await req.json();

        const existingCartItem = await prisma.product.findFirst({
            where: {
                id: cart.id,
                cartId: cartId,
                productId: {id in data.product}
            },
        });

        if (existingCartItem) {
            return NextResponse.json(
                { error: "Cart already exists" },
                { status: 400 }
            );
        }

        const newCartItems = await prisma.product.create({
            data: {
                id: id as number,
                cartId: cartId as number,
                productId: productId as number,
                quantity: quantity as number,
                cart: cart.id,
                product: product.id
            },
        });

        return NextResponse.json(newProduct);
    } catch (error) {
        console.error("Error creating product:", error);
        return NextResponse.json(
            { error: "Failed to create product" },
            { status: 500 }
        );
    }
}