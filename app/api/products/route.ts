import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const products = await prisma.product.findMany({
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
        return NextResponse.json(products);
    } catch (error) {
        console.error("Error fetching all products:", error);
        return NextResponse.json({ error: "Failed to fetch all products" }, { status: 500 });
    }
}
