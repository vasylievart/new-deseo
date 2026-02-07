import {ProductType} from "@/app/test/product/[[...slug]]/page";


const API_BASE_URL = '/api/products';

export async function getAllProducts(): Promise<ProductType[]> {
    try {
        const res = await fetch(`${API_BASE_URL}`, { next: { revalidate: 3600 } });
        console.log("Got all products by api", res);// Revalidate after 1 hour
        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(`Failed to fetch all products: ${res.status} - ${errorData.message || 'Unknown error'}`);
        }
        const data = await res.json();
        console.log("Got all products data by api", data);
        if (Array.isArray(data)) {
            return data;
        } else if (data && typeof data === 'object' && data.message) {
            console.warn(data.message);
            return []; // No products found, return empty array
        }
        throw new Error("Unexpected API response for all products");
    } catch (error) {
        console.error("Error in getAllProducts:", error);
        return []; // Return empty array on error
    }
}

export async function getProductsByCategory(category: string): Promise<ProductType[]> {
    try {
        const res = await fetch(`${API_BASE_URL}/category/${encodeURIComponent(category)}`, { next: { revalidate: 3600 } });
        console.log(encodeURIComponent(category));
        console.log("Got all products by category from api", res);
        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(`Failed to fetch products for category "${category}": ${res.status} - ${errorData.message || 'Unknown error'}`);
        }
        const data = await res.json();
        console.log("Got all products data by category from api", data);
        if (Array.isArray(data)) {
            return data;
        } else if (data && typeof data === 'object' && data.message) {
            console.warn(data.message);
            return []; // No products found, return empty array
        }
        throw new Error("Unexpected API response for category products");
    } catch (error) {
        console.error("Error in getProductsByCategory:", error);
        return []; // Return empty array on error
    }
}

export async function getProductsByCollection(collection: string): Promise<ProductType[]> {
    try {
        const res = await fetch(`${API_BASE_URL}/collection/${encodeURIComponent(collection)}`, { next: { revalidate: 3600 } });
        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(`Failed to fetch products for collection "${collection}": ${res.status} - ${errorData.message || 'Unknown error'}`);
        }
        const data = await res.json();
        console.log("Got all products data by collection from api", data);
        if (Array.isArray(data)) {
            return data;
        } else if (data && typeof data === 'object' && data.message) {
            console.warn(data.message);
            return []; // No products found, return empty array
        }
        throw new Error("Unexpected API response for collection products");
    } catch (error) {
        console.error("Error in getProductsByCollection:", error);
        return []; // Return empty array on error
    }
}

export async function getProductsOnSale(): Promise<ProductType[]> {
    try {
        const res = await fetch(`${API_BASE_URL}/outlet`, { next: { revalidate: 3600 } });
        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(`Failed to fetch products on sale: ${res.status} - ${errorData.message || 'Unknown error'}`);
        }
        const data = await res.json();
        if (Array.isArray(data)) {
            return data;
        } else if (data && typeof data === 'object' && data.message) {
            console.warn(data.message);
            return []; // No products found, return empty array
        }
        throw new Error("Unexpected API response for outlet products");
    } catch (error) {
        console.error("Error in getProductsOnSale:", error);
        return []; // Return empty array on error
    }
}