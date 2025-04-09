"use client"
import { useSession } from "next-auth/react";
import SignOutButton from "@/components/signout";
import { useEffect, useState } from "react";
import DashboardTable from "@/components/DashboardTable";
import AccountDetails from "@/components/AccountDetails";
import {useRouter} from "next/navigation";
import {User} from "next-auth";


type Order = {
    status: "success"| "canceled" | "pending";
    image: string;
    name: string;
    sizes: number[];
    color: string;
    price: number;
}


const Page = () => {
    const {data: session, status} = useSession();
    const [user, setUser] = useState<User | null>(null);
    const [activeTab, setActiveTab] = useState<"dashboard" | "account">("dashboard");
    const router = useRouter();

    useEffect(() => {
        if (status === "authenticated") {
            if (session?.user?.role !== "USER") {
                router.replace("/dashboard")
            } else {
                setUser(session.user);
            }
        }
    }, [session, status, router]);


    if (status === "loading") return <p>Loading...</p>;
    if (!user) return <p>No user data available</p>;

    const products: Order[] = [
        {
            status: "success",
            image: "/ring-1.png",
            name: "Beautiful Ring",
            sizes: [17],
            color: "gold",
            price: 25.00,
        },
        {
            status: "canceled",
            image: "/ring-1.png",
            name: "Beautiful Ring",
            sizes: [17],
            color: "silver",
            price: 24.00,
        },
        {
            status: "pending",
            image: "/ring-1.png",
            name: "Beautiful Ring",
            sizes: [18],
            color: "black",
            price: 22.50,
        }
    ] ;

    return (
        <div className="flex w-full h-full px-[60px] py-8 justify-center">
            <div className={`flex flex-col w-[900px] h-[240px] border border-text_green ${activeTab === "account" ? "border-none  h-[720px]" : ""}`}>
                <div className="flex flex-row  px-10 justify-between border border-text_green font-bold">
                    <button onClick={() => setActiveTab("dashboard")}
                            className={`hover:bg-text_green hover:text-text_beige px-4 py-2 ${activeTab === "dashboard" ? "bg-text_green text-text_beige" : ""}`}>
                        Dashboard
                    </button>
                    <button onClick={() => setActiveTab("account")} className={`hover:bg-text_green hover:text-text_beige px-4 py-2 ${activeTab === "account" ? "bg-text_green text-text_beige" : ""}`}>
                        Account Details
                    </button>
                    <span className="flex hover:bg-text_green hover:text-text_beige px-4">
                      <SignOutButton/>
                  </span>
                </div>
                <div>
                    {activeTab === "dashboard" ? <DashboardTable products={products}/> : <AccountDetails/>}
                </div>
                <pre>{session?.user?.email}</pre>
                <pre>{session?.user?.id}</pre>
            </div>
        </div>
    )
}

export default Page;