import { useEffect, useState } from "react";

interface ShippingOption {
    id: number;
    country: string;
    cost: number;
    zona: string;
}

export const useShippingCost = (country: string | null) => {
    const [shippingCost, setShippingCost] = useState<number | null>(null);
    const [zona, setZona] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchShippingData = async () => {
            if (!country) return;

            setLoading(true);
            try {
                const res = await fetch('/data/shipping.json');
                const data: ShippingOption[] = await res.json();

                const match = data.find(item => item.country.toLowerCase() === country.toLowerCase());

                if (match) {
                    setShippingCost(match.cost);
                    setZona(match.zona);
                } else {
                    setShippingCost(null);
                    setZona(null);
                }

            } catch (error) {
                console.error("Error fetching shipping data:", error);
                setShippingCost(null);
                setZona(null);
            } finally {
                setLoading(false);
            }
        };

        fetchShippingData();
    }, [country]);

    return { shippingCost, zona, loading };
};
