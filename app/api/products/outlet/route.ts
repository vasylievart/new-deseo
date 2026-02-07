// app/api/products/outlet/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const products = await prisma.product.findMany({
            where: {
                isOnSale: true,
            },
            include: {
                category: true,
                collection: true,
                items: {
                    include: {
                        materials: {
                            include: {
                                material: true
                            }
                        },
                        colors: {
                            include: {
                                color: true
                            }
                        },
                        sizes: {
                            include: {
                                size: true
                            }
                        },
                    },
                },
            },
        });

        if (!products || products.length === 0) {
            return NextResponse.json(
                { message: `No products currently on sale` },
                { status: 200 }
            );
        }
        return NextResponse.json(products);
    } catch (error) {
        console.error("Error fetching outlet products:", error);
        return NextResponse.json({ error: "Failed to fetch outlet products" }, { status: 500 });
    }
}