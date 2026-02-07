import {prisma} from "@/lib/prisma";
import {NextRequest, NextResponse} from "next/server";

export async function GET(req: NextRequest, {params} : {params: {category: string}}) {
    const {category} = await params;
    try {
        const products = await prisma.product.findMany({
            where: {
                category: {
                    name: {
                        equals: category,
                        mode: "insensitive"
                    },
                },
            },
            include: {
                category: true,
                items: {
                    include: {
                        materials: {
                            include:{
                                material: true,
                            }
                        },
                        colors: {
                            include: {
                                color: true,
                            }
                        },
                        sizes: {
                            include: {
                                size: true,
                            }
                        },
                    }
                },
            },
        });
        console.log("Get products by category", products);

        if (!products || products.length === 0) {
            return NextResponse.json(
                { message: `No products found for category: ${category}` },
                { status: 200 } // Or 404, depending on your desired behavior
            );
        }
        console.log("Fetched specify products:", products);
        return NextResponse.json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}