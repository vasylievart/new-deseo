import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const newProduct = await req.json();
        const categories = newProduct.categories;

        if (!categories || !Array.isArray(categories) || categories.length === 0) {
            return NextResponse.json({ error: "At least one category is required" }, { status: 400 });
        }

        newProduct.id = Math.floor(Math.random() * 1000000); // Generate a random ID

        categories.forEach((category) => {
            const filePath = path.join(process.cwd(), `public/data/${category}.json`);
            let products = [];

            if (fs.existsSync(filePath)) {
                const fileData = fs.readFileSync(filePath, "utf8");
                products = JSON.parse(fileData);
            }

            products.push(newProduct);
            fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
        });

        return NextResponse.json({ message: "Product saved successfully in multiple categories" });
    } catch (error) {
        return NextResponse.json({ error: "Failed to save product" }, { status: 500 });
    }
}



