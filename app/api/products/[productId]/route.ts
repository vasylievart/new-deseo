import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
    request: Request,
    { params }: { params: { productId: string } }
) {
    const id = Number(params.productId);

    if (isNaN(id)) {
        return new NextResponse("Invalid product ID", { status: 400 });
    }

    const product = await prisma.product.findUnique({
        where: {
            id,
        },
    });
    console.log(product);

    if (!product) {
        return new NextResponse("Product not found", { status: 404 });
    }

    return NextResponse.json(product);
    console.log(product);
}

