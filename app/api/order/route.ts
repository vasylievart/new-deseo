import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {prisma} from "@/lib/prisma";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { items, totalAmount } = body;

        if (!items || !totalAmount) {
            return NextResponse.json(
                { error: "Missing order items or totalAmount" },
                { status: 400 }
            );
        }

        const order = await prisma.order.create({
            data: {
                token: crypto.randomUUID(),
                items,
                totalAmount,
                status: "PENDING",
                fullName: "",
                phone: "",
                email: "",
                country: "",
                city: "",
                postAddress: "",
                deliveryAddress: "",
            },
        });

        return NextResponse.json(order);
    } catch (err) {
        console.error("Order creation failed:", err);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}


