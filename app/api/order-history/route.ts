import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "public/history.json");

export async function GET() {
    try {
        const data = await fs.readFile(filePath, "utf8");
        return NextResponse.json(JSON.parse(data));
    } catch (error) {
        return NextResponse.json({ error: "Failed to load order history", details: error }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json(); // Get incoming data

        if (!Array.isArray(body)) {
            return NextResponse.json({ error: "Invalid data format" }, { status: 400 });
        }

        // Read existing data
        let existingOrders: any[] = [];
        try {
            const existingData = await fs.readFile(filePath, "utf8");
            existingOrders = JSON.parse(existingData);
        } catch (readError) {
            console.error("Error reading history.json, assuming empty file:", readError);
        }

        // Flatten the existing orders to remove any nested arrays
        existingOrders = existingOrders.flat();

        // Merge new orders properly
        const updatedOrders = [...existingOrders, ...body];

        // Save updated JSON to the file
        await fs.writeFile(filePath, JSON.stringify(updatedOrders, null, 2), "utf8");

        return NextResponse.json({ message: "Order history updated successfully!" });
    } catch (error) {
        return NextResponse.json({ error: "Failed to save order history", details: error }, { status: 500 });
    }
}





