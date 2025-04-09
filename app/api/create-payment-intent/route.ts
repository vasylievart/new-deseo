import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-02-24.acacia" });

export async function POST(req: Request) {
    try {
        const { amount } = await req.json();

        if (!amount) {
            return NextResponse.json({ error: "Amount is required" }, { status: 400 });
        }

        const paymentIntent = await stripe.paymentIntents.create({
            amount, // Amount must be in cents
            currency: "eur",
        });

        return NextResponse.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message: "An unknown error occurred";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}
