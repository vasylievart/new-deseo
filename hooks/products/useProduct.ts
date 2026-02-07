import { useEffect, useState } from 'react';
import { getAllProducts } from '@/lib/api/products';

export function useProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchProduct(){
            try {
                const res = await fetch("/api/products");
                if (!res.ok) throw new Error(`Status: ${res.status}`);
                const data = await res.json();
                setProducts(data);
                setLoading(true);
            } catch (err) {
                console.error("Client fetch error:", err);
            }
        }
        fetchProduct();
    },[]);

    return { products, loading };
}