import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { fullName, email, rating, comment, productId } = body;

        if (!fullName || !email || !comment || typeof rating !== "number" || !productId) {
            return NextResponse.json(
                { success: false, error: "Missing required fields" },
                { status: 400 }
            );
        }

        const normalEmail = email.trim().toLowerCase();


        let user = await prisma.user.findUnique({ where: { email: normalEmail } });

        // 2. If not, create a "GUEST" user
        if (!user) {
            user = await prisma.user.create({
                data: {
                    email: normalEmail,
                    fullName: fullName.trim(),
                    role: "GUEST",
                },
            });
        }

        // 3. Create review
        const review = await prisma.review.create({

            data: {
                rating,
                comment: comment.trim(),
                product: { connect: { id: Number(productId) } },
                user: { connect: { id: user.id } },
            },
            include: {
                user: true,
                product: productId,
            },
        });

        return NextResponse.json({ success: true, review }, { status: 201 });

    } catch (error) {
        console.error("Error submitting review:", error);
        return NextResponse.json(
            { success: false, error: "Failed to submit review" },
            { status: 500 }
        );
    }
}
