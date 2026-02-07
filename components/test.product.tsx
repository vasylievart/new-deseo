
import TestThumbnail from "@/components/TestThumbnail";
import {Product} from "@prisma/client";
import {useEffect, useState} from "react";
import {useSearchParams} from "next/navigation";

const Page = () => {
    const [products, setProducts] = useState<Product[]>([]);

    const searchParams = useSearchParams();
    const category = searchParams.get("category") || "";
    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await fetch(`/api/products?category=${category}`);
                if (!res.ok) {
                    throw new Error("Failed to fetch products");
                }
                const data: Product[] = await res.json();
                setProducts(data);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        }
        fetchProducts();
    }, [category]);


    return (
        <div>
            {products.length > 0 && (
                products.map((product: Product) => (
                    <div key = {product.id}>
                        <TestThumbnail product={product} />
                    </div>

                ))
            )}
        </div>
    )
}

export default Page;