import {prisma} from "@/lib/prisma";
import {NextRequest, NextResponse} from "next/server";


export async function GET() {
    const products = await prisma.product.findMany({
        include:{
            items: true,
        }
    });
    console.log("Api call", products);
    return NextResponse.json(products);

}

export async function POST(req: NextRequest) {
    try {
        const {
            id,
            name,
            image,
            backgroundImage,
            category,
            items,
        } = await req.json();

        const existingProduct = await prisma.product.findFirst({
            where: {
                name: name,
            },
            include: {
                items,
                category,
            }
        });

        if (existingProduct) {
            return NextResponse.json(
                { error: "Product already exists" },
                { status: 400 }
            );
        }

        const newProduct = await prisma.product.create({
            data: {
                id: id as number,
                categories: categories as string[],
                name: name as string,
                price: price as number,
                image: image as string,
                backgroundImage: backgroundImage as string,
                materials: materials as string[],
                description: description as string,
                sizes: sizes as number[],
                colors: colors as string[],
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