import { useEffect, useState } from "react";

type OrderItem = {
    id: number;
    productItemId: number;
    quantity: number;
    name: string;
    price: number;
    image: string;
    sizes: number[];
    materials: string[];
    colors: string[];
};

type OrderData = {
    id: number;
    token: string;
    items: OrderItem[];
    totalAmount: number;
};

export const useOrderByToken = () => {
    const [order, setOrder] = useState<OrderData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const tokenFromUrl = urlParams.get("order");

        if (!tokenFromUrl) {
            setError("Order token not found in URL");
            setLoading(false);
            return;
        }

        setToken(tokenFromUrl);

        const fetchOrder = async () => {
            try {
                const res = await fetch(`/api/order/${tokenFromUrl}`);
                const data = await res.json();
                console.log("Fetched order data:", data);
                console.log("New toke:", tokenFromUrl)

                if (!res.ok) {
                    throw new Error(data.error || "Failed to fetch order");
                }

                setOrder(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, []);

    return { order, loading, error, token };
};
