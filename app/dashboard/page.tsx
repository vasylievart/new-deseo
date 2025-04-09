"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {useEffect} from "react";
import {useUserSession} from "@/utils/UserSessionContext";




export default function Dashboard() {
    //const { data: session, status } = useSession();
    const router = useRouter();

    const {role} = useUserSession();
    if (role === "ADMIN") {
        router.replace("/dashboard/users");
    } else if (role === "USER") {
        router.replace("/dashboard/user");
    } else return <p>Access denied</p>

    /*useEffect(() => {
        if (status === "authenticated") {
            if (session?.user?.role === "ADMIN") {
                router.replace("/dashboard/admin");
            } else if (session?.user?.role === "USER") {
                router.replace("/dashboard/user");
            }
        }
    }, [session, status, router]);*/

    if (status === "loading") {
        return <p>Loading...</p>;
    }

    return null; // No UI here; just redirecting based on role
}

