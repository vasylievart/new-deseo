"use client";
import React, {useCallback, useState} from 'react';
import Image from "next/image";
import DeliveryInfoModal from "@/components/admin_dashboard/DeliveryInfoModal";
import FormatCurrency from "@/utils/FormatCurrency";
import {downloadPdfFile} from "@/components/admin_dashboard/GeneratePDF";
import {CloudDownload} from "lucide-react";


export type ActiveOrderType = {
    orderId: number;
    image: string;
    name: string;
    description: { sizes: number[]; materials: string[]; colors: string[] }[];
    price: number;
    status: "success" | "canceled" | "pending";
    paymentStatus: "payed" | "pending";
    deliveryInformation: { name: string; surname: string; email: string; country: string; city: string; postAddress: number; deliveryAddress: string }[];
    createdAt: string;
};

interface ActiveOrderProps {
    products: ActiveOrderType[];
}

const ActiveOrder: React.FC<ActiveOrderProps> = ({ products }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDeliveryInfo, setSelectedDeliveryInfo] = useState<ActiveOrderType['deliveryInformation'] | null>(null);
    const [orderStatuses, setOrderStatuses] = useState<{ [key: number]: "success" | "canceled" | "pending" }>(
        Object.fromEntries(products.map((p) => [p.orderId, p.status]))
    );

    const handleStatusChange = useCallback(
        async (orderId: number, newStatus: "success" | "canceled") => {
            setOrderStatuses((prev) => ({
                ...prev,
                [orderId]: newStatus,
            }));

            if (newStatus !== "success") return;

            try {
                const response = await fetch("/api/history");
                if (!response.ok) {
                    throw new Error("Failed to fetch order history");
                }

                const history = await response.json();

                const archivedOrder = products.find((p) => p.orderId === orderId);
                if (!archivedOrder) {
                    console.error("Order not found:", orderId);
                    return;
                }

                const updatedHistory = [
                    ...history,
                    { ...archivedOrder, status: "success" },
                ];

                const postResponse = await fetch("/api/order-history", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(updatedHistory),
                });

                if (!postResponse.ok) {
                    throw new Error("Failed to update history");
                }

                alert("✅ Order was finalized successfully!");
            } catch (error) {
                console.error("❌ Error finalizing order:", error);
            }
        },
        [products]
    );



    const openDeliveryModal = (deliveryInfo: ActiveOrderType['deliveryInformation']) => {
        setSelectedDeliveryInfo(deliveryInfo);
        setIsModalOpen(true);
    };

    const closeDeliveryModal = () => {
        setSelectedDeliveryInfo(null);
        setIsModalOpen(false);
    };



    return (
        <div className="w-full h-full px-60">
            <table className="w-full border border-text_green">
                <thead>
                <tr className="flex justify-between w-full border border-text_green">
                    <th className="px-4 py-2">Id</th>
                    <th className="px-4 py-2 w-20">Image</th>
                    <th className="px-4 py-2 w-[150px]">Name</th>
                    <th className="px-4 py-2 w-40">Description</th>
                    <th className="px-4 py-2">Price</th>
                    <th className="px-4 py-2 w-[98px]">Status</th>
                    <th className="px-4 py-2 w-[84px]">Payment Status</th>
                    <th className="px-4 py-2">Delivery Information</th>
                    <th className="px-4 py-2">File</th>
                </tr>
                </thead>
                <tbody>
                {products.map((product) => (
                    <tr key={product.orderId} className="flex justify-between border-b border-gray-200 py-2">
                        <td className="px-4 py-2 w-12">{product.orderId}</td>
                        <td className="px-4 py-2">
                            <Image src={product.image} alt={product.name} width={24} height={36}
                                   className="w-12 h-12 object-cover"/>
                        </td>
                        <td className="px-4 py-2">{product.name}</td>
                        <td className="px-4 py-2 text-sm w-40">
                            {product.description.length > 0 ? (
                                <>
                                    Sizes: {product.description[0].sizes.join(', ')}
                                    <br/>
                                    Materials: {product.description[0].materials.join(', ')}
                                    <br/>
                                    Colors: {product.description[0].colors.join(', ')}
                                </>
                            ) : (
                                'No description'
                            )}
                        </td>
                        <td className="px-4 py-2">{FormatCurrency(product.price)}</td>
                        <td className="px-4 py-2"
                            onClick={() => {
                                const newStatus = prompt('Enter new status (success or canceled):')?.toLowerCase();
                                if (newStatus === 'success' || newStatus === 'canceled') {
                                    void handleStatusChange(product.orderId, newStatus);
                                } else {
                                    alert('Invalid status!');
                                }
                            }}>
                            {orderStatuses[product.orderId]}</td>
                        <td className="px-4 py-2">{product.paymentStatus}</td>
                        <td className="px-4 py-2 cursor-pointer hover:underline"
                            onClick={() => openDeliveryModal(product.deliveryInformation)}>
                            Delivery Information
                        </td>
                        <td className="pr-4 pl-2 py-2">
                            <button onClick={() => downloadPdfFile(product)}
                                    className="border-2 border-text_green p-1">
                                <CloudDownload />
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {isModalOpen && selectedDeliveryInfo && (
                <DeliveryInfoModal deliveryInfo={selectedDeliveryInfo} onClose={closeDeliveryModal}/>
            )}
        </div>
    );
};

export default ActiveOrder;