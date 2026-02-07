// /app/api/order/[token]/route.ts
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";


export async function GET(
    req: NextRequest,
    { params }: { params: { token: string } }
) {
    const {token}  =  params;

    try {
        const order = await prisma.order.findUnique({
            where:{token},
            select: {
                id: true,
                token: true,
                items: true,
                totalAmount: true,
            },
        });
        console.log(token);
        console.log("Found order by token:",order);

        if (!order) {
            return NextResponse.json({ error: "Order not found" }, { status: 404 });
        }

        return NextResponse.json(order);
    } catch (error) {
        console.error("Error fetching order:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function PATCH(
    req: NextRequest,
    { params }: { params: { token: string } }
) {
    const { token } = params;

    try {
        const body = await req.json();

        const updatedOrder = await prisma.order.update({
            where: { token },
            data: {
                fullName: body.fullName,
                email: body.email,
                phone: body.phone,
                country: body.country,
                city: body.city,
                postAddress: body.postAddress,
                deliveryAddress: body.deliveryAddress,
                comment: body.comment,
            },
        });
        console.log("Get updated order:", updatedOrder);

        return NextResponse.json(updatedOrder);
    } catch (error) {
        console.error("Error updating order:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
