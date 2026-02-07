import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { code } = await req.json();

        const coupon = await prisma.coupon.findUnique({
            where: { code },
        });

        if (!coupon) {
            return NextResponse.json({ error: "Coupon not found" }, { status: 404 });
        }

        if (coupon.used) {
            return NextResponse.json({ error: "Coupon already used" }, { status: 400 });
        }


        await prisma.coupon.update({
            where: { code },
            data: { used: true },
        });

        return NextResponse.json({
            discount: coupon.discount,
            used: true,
        });
    } catch (error) {
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}

