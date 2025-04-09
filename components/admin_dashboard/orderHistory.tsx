import React, { useEffect, useState } from "react";
import FormatCurrency from "@/utils/FormatCurrency";

export type OrderHistoryType = {
    orderId: number;
    image: string;
    name: string;
    description: { sizes: number[]; materials: string[]; colors: string[] }[];
    price: number;
    status: "success" | "canceled" | "pending";
    paymentStatus: "payed" | "pending";
    deliveryInformation: {
        name: string;
        surname: string;
        email: string;
        country: string;
        city: string;
        postAddress: number;
        deliveryAddress: string;
    }[];
    createdAt: Date; // Ensure it's a string if it's coming from JSON
};

const OrderHistory: React.FC = () => {
    const [orderHistory, setOrderHistory] = useState<OrderHistoryType[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchOrderHistory = async () => {
            try {
                const response = await fetch("/api/order-history");
                if (!response.ok) {
                    return new Error("Failed to load order history");
                }
                const data = await response.json();
                setOrderHistory(data);
                console.log("Fetched order history:", data);
                console.log("Type of data:", Array.isArray(data)); // Should be true
                console.log("First element:", data[0]);
                console.log("Length of data:", data.length);

            } catch (err) {
                setError(err instanceof Error ? err.message : "An unknown error occurred");
            } finally {
                setLoading(false);
            }
        };

        fetchOrderHistory();
    }, []);

    if (loading) return <p>Loading order history...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="w-full h-full px-[60px] mt-4">
            <div style={{ maxHeight: '240px', overflowY: 'auto' }} className="flex flex-col">
                <h2 className="text-xl font-bold mb-4">Order History</h2>
                <ul>
                    {orderHistory.map((order) => (
                        <li key={`${order.orderId}-${order.createdAt}`} className="flex flex-row gap-4 border p-4 mb-2">
                            <p><strong>Order ID: </strong> {order.orderId}</p>
                            <p><strong>Name: </strong> {order.name}</p>
                            <p><strong>Description: </strong>
                                {order.description.length > 0 ?  (
                                    <>
                                        Sizes: {order.description[0].sizes.join(', ')}
                                        <br/>
                                        Materials: {order.description[0].materials.join(', ')}
                                        <br/>
                                        Colors: {order.description[0].colors.join(', ')}
                                    </>
                                ) : "No description"}
                            </p>
                            <p><strong>Price:</strong> {FormatCurrency(order.price)}</p>
                            <p><strong>Status:</strong> {order.status}</p>
                            <p><strong>Payment Status:</strong> {order.paymentStatus}</p>
                            <p><strong>Delivery Info: </strong>
                                {order.deliveryInformation.length > 0 ? (
                                    <>
                                        Name: {order.deliveryInformation[0].name}
                                        <br/>
                                        Surname: {order.deliveryInformation[0].surname}
                                        <br/>
                                        Email: {order.deliveryInformation[0].email}
                                        <br/>
                                        Country: {order.deliveryInformation[0].country}
                                        <br/>
                                        City: {order.deliveryInformation[0].city}
                                        <br/>
                                        Post Address: {order.deliveryInformation[0].postAddress}
                                        <br/>
                                        Delivery Address: {order.deliveryInformation[0].deliveryAddress}
                                    </>
                                ) : "No delivery information"}
                            </p>
                            <p><strong>Created: </strong>
                                {new Date(order.createdAt).toLocaleString()}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default OrderHistory;
