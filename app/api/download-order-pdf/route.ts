import { NextRequest, NextResponse } from "next/server";
import pdfMake from "pdfmake";
import path from "path";

const fonts = {
    Roboto: {
        normal: path.resolve("./public/fonts/Roboto-Regular.ttf"), // Ensure font path is correct
        bold: path.resolve("./public/fonts/Roboto-Medium.ttf"),
        italics: path.resolve("./public/fonts/Roboto-Italic.ttf"),
        bolditalics: path.resolve("./public/fonts/Roboto-MediumItalic.ttf"),
    },
};

const printer = new pdfMake(fonts);

interface DeliveryInformation {
    name: string;
    surname: string;
    email: string;
    country: string;
    city: string;
    postAddress: number;
    deliveryAddress: string;
}

interface Order {
    orderId: number;
    image: string;
    name: string;
    description: { sizes: number[]; materials: string[]; colors: string[] }[];
    price: number;
    deliveryInformation: DeliveryInformation[];
}

export async function POST(req: NextRequest) {
    try {
        const order: Order = await req.json();

        if (!order || !order.deliveryInformation || order.deliveryInformation.length === 0) {
            return NextResponse.json({ error: "Invalid order data" }, { status: 400 });
        }

        const deliveryInfo = order.deliveryInformation[0];

        const docDefinition = {
            content: [
                { text: `Order ID: ${order.orderId}`, style: "header" },
                { text: "Delivery Information", style: "subheader" },
                { text: `Name: ${deliveryInfo.name} ${deliveryInfo.surname}` },
                { text: `Email: ${deliveryInfo.email}` },
                { text: `Country: ${deliveryInfo.country}` },
                { text: `City: ${deliveryInfo.city}` },
                { text: `Post Address: ${deliveryInfo.postAddress}` },
                { text: `Delivery Address: ${deliveryInfo.deliveryAddress}` },
            ],
            styles: {
                header: { fontSize: 18, bold: true, margin: [0, 0, 0, 10] as [number, number, number, number] },
                subheader: { fontSize: 14, bold: true, margin: [0, 10, 0, 5] as [number, number, number, number] },
            },
        };

        const pdfDoc = printer.createPdfKitDocument(docDefinition);
        const chunks: Buffer[] = [];

        pdfDoc.on("data", (chunk: Buffer) => {
            chunks.push(chunk);
        });

        return new Promise<NextResponse>((resolve) => {
            pdfDoc.on("end", () => {
                const pdfBuffer = Buffer.concat(chunks);
                resolve(
                    new NextResponse(pdfBuffer, {
                        status: 200,
                        headers: {
                            "Content-Type": "application/pdf",
                            "Content-Disposition": `attachment; filename="order_${order.orderId}.pdf"`,
                        },
                    })
                );
            });

            pdfDoc.end();
        });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}
