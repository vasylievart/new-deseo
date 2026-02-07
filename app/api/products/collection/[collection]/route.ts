import {prisma} from "@/lib/prisma";
import {NextRequest, NextResponse} from "next/server";

export async function GET(req: NextRequest, {params} : {params: {collection: string}}) {
    const {collection} = await params;
    try {
        const products = await prisma.product.findMany({
            where: {
                collection: {
                    name: {
                        equals: collection,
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

        if (!products || products.length === 0) {
            return NextResponse.json(
                { message: `No products found for collection: ${collection}` },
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