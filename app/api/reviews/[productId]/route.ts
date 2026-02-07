import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";

async function GET (req: NextRequest, params : {productId: string}) {
    const {productId} = await params;
    try {
        const userReviews = await prisma.review.findMany ({
            where: {
                productId: Number(params.productId),
            },
            include: {
                user: true,
                product: true,
            },
        });
        if (!userReviews) {
            return NextResponse.json(
                { message: `No reviews found for product: ${productId}` },
                { status: 200 }
            );
        }
        async function POST (req: NextRequest, params : {productId: string}) {
            const {productId} = await params;
            try {
                const newReview = await prisma.review.create({
                    where: {
                        productId: Number(params.productId),
                    }
                });
            }
        }
    } catch (error) {
        console.error("Error fetching review:", error);
        return NextResponse.json({ error: error }, { status: 500 });
    }
}
