"use client";

import React, {useEffect, useState} from 'react';
import ActiveOrder, {ActiveOrderType} from "@/components/admin_dashboard/ActiveOrder";
import SignOutButton from "@/components/signout";
import Statistic from "@/components/admin_dashboard/Statistic";
import UserActivities from "@/components/admin_dashboard/userActivities";
import ProductManagement from "@/components/admin_dashboard/productManagement";
import OrderHistory from "@/components/admin_dashboard/orderHistory";
import {useSession} from "next-auth/react";
import {useRouter} from "next/navigation";
import {User} from "next-auth";





const Page = () => {
    const [activeTab, setActiveTab] = useState<"activeOrders" | "statistic" | "userActivities" | "productManage" | "orderHistory">("activeOrders");
    const {data: session, status} = useSession();
    const [admin, setAdmin] = useState<User | null>(null);
    const router = useRouter();

    useEffect(() => {
        if (status === "authenticated") {
            if (session?.user?.role !== "ADMIN") {
                router.replace("/dashboard")
            } else {
                setAdmin(session.user);
            }
        }
    }, [session, status, router]);

    if (status === "loading") return <p>Loading...</p>;
    if (!admin) return <p>No user data available</p>;

    const product: ActiveOrderType[]  = [{
        orderId: 1,
        name: "Beautiful Ring",
        image: "/ring-1.png",
        description: [{sizes: [17], materials: ["beads"], colors: ["white"]}],
        price: 22.00,
        status: "pending",
        paymentStatus: "payed" as "payed" | "pending",
        deliveryInformation: [{
            name: "Lincoln",
            surname: "Vasyliev",
            email: "linciln@shmincoln.com",
            country: "Spain",
            city: "Barcelona",
            postAddress: 1234,
            deliveryAddress: "Me casa"
        }],
        createdAt: new Date().toISOString(),
    },
    {
        orderId:2,
        name: "Beautiful Ring",
        image: "/ring-1.png",
        description: [{sizes: [17], materials: ["beads"], colors: ["white"]}],
        price: 22.00,
        status: "pending",
        paymentStatus: "payed" as "payed" | "pending",
        deliveryInformation: [{
            name: "Lincoln",
            surname: "Vasyliev",
            email: "linciln@shmincoln.com",
            country: "Spain",
            city: "Barcelona",
            postAddress: 1234,
            deliveryAddress: "Me casa"
        }],
        createdAt: new Date().toISOString(),
    }];
    return (
        <div className="w-full h-full">
            <span className="flex flex-row justify-center text-[32px]"><h1>Admin Dashboard</h1></span>
            <div className="flex flex-col">
                <div className="flex flex-row justify-center gap-4 px-[60px]">
                    <a
                        className={`hover:bg-text_green hover:text-text_beige p-2 ${activeTab === "activeOrders" ? "bg-text_green text-text_beige" : ""}`}
                        onClick={() => setActiveTab("activeOrders")}>
                        Active orders
                    </a>
                    <a
                        className={`hover:bg-text_green hover:text-text_beige p-2 ${activeTab === "statistic" ? "bg-text_green text-text_beige" : ""}`}
                        onClick={() => setActiveTab("statistic")}>
                        Statistic
                    </a>
                    <a
                        className={`hover:bg-text_green hover:text-text_beige p-2 ${activeTab === "userActivities" ? "bg-text_green text-text_beige" : ""}`}
                        onClick={() => setActiveTab("userActivities")}>
                        Users activities
                    </a>
                    <a
                        className={`hover:bg-text_green hover:text-text_beige p-2 ${activeTab === "productManage" ? "bg-text_green text-text_beige" : ""}`}
                        onClick={() => setActiveTab("productManage")}>
                        Product Management
                    </a>
                    <a
                        className={`hover:bg-text_green hover:text-text_beige p-2 ${activeTab === "orderHistory" ? "bg-text_green text-text_beige" : ""}`}
                        onClick={() => setActiveTab("orderHistory")}>
                        Order history
                    </a>
                    <a className="hover:bg-text_green hover:text-text_beige p-2"><SignOutButton/></a>
                </div>
                {
                      activeTab === "activeOrders" ? <ActiveOrder products={product}/>
                    : activeTab === "statistic" ? <Statistic/>
                    : activeTab === "userActivities" ? <UserActivities/>
                    : activeTab === "productManage" ? <ProductManagement/> : <OrderHistory/>
                }

            </div>
        </div>
    );
};

export default Page;