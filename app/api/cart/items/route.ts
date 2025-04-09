import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { cartId, productId } = await req.json();

        if (!cartId || !productId) {
            return NextResponse.json({ error: "Missing cartId or productId" }, { status: 400 });
        }

        const numericCartId = parseInt(cartId as string);
        const numericProductId = parseInt(productId as string);

        if (isNaN(numericCartId) || isNaN(numericProductId)) {
            return NextResponse.json({ error: "Invalid cartId or productId" }, { status: 400 });
        }

        // Check if the product exists
        const productExists = await prisma.product.findUnique({
            where: { id: numericProductId },
        });
        console.log("If product already exist", productExists);

        if (!productExists) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        // Check if the cart exists
        const cartExists = await prisma.cart.findUnique({
            where: { id: numericCartId },
        });
        console.log("If cart allready exist",cartExists);

        if (!cartExists) {
            return NextResponse.json({ error: "Cart not found" }, { status: 404 });
        }

        // Check if the item is already in the cart
        const existingCartItem = await prisma.cartItem.findFirst({
            where: {
                cartId: numericCartId,
                productId: numericProductId,
            },
        });
        console.log("If cart items exist",existingCartItem);

        let cartItem;

        if (existingCartItem) {
            // If the item exists, you might want to increment the quantity instead
            // For now, let's just return a message indicating it exists
            return NextResponse.json({ message: "Product already in cart" }, { status: 200 });
        } else {
            // Create a new cart item
            cartItem = await prisma.cartItem.create({
                data: {
                    cartId: numericCartId,
                    productId: numericProductId,
                },
                include: {
                    product: true, // Include product details in the response
                },
            });
            console.log("If is new cart item",cartItem);
            return NextResponse.json(cartItem, { status: 201 });
        }
    } catch (error: any) {
        console.error("Error creating cart item:", error);
        return NextResponse.json({ error: "Failed to create cart item" }, { status: 500 });
    }
}

