import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
    try {
        const newCart = await prisma.cart.create({
            data: {
            },
        });
        console.log("If was created new cart", newCart);

        return NextResponse.json(newCart);
    } catch (error) {
        console.error("Error creating cart:", error);
        return NextResponse.json({ error: "Failed to create cart" }, { status: 500 });
    }
}




