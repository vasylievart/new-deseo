import {prisma} from "@/lib/prisma";
import {NextRequest, NextResponse} from "next/server";

export async function GET(req: NextRequest, {params} : {params: {id: string}}) {
    const {id} = await params;
    try {
        const product = await prisma.product.findUnique({
            where: {
                id: Number(params.id),
            },
            include: {
                category: true,
                Review: {
                    include: {
                        user: true,
                    }
                },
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

        if (!product) {
            return NextResponse.json(
                { message: `No products found for product: ${id}` },
                { status: 200 } // Or 404, depending on your desired behavior
            );
        }
        console.log("Fetched specify products:", product);
        return NextResponse.json(product);
    } catch (error) {
        console.error("Error fetching products:", error);
        return NextResponse.json({ error: error }, { status: 500 });
    }
}