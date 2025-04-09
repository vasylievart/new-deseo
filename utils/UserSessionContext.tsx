"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {User} from "next-auth";

type Role = "GUEST" | "USER" | "ADMIN";

interface UserSessionContextType {
    role: Role;
    isAuthenticated: boolean;
    user: User | null;
}

const UserSessionContext = createContext<UserSessionContextType | undefined>(undefined);

export const UserSessionProvider = ({ children }: { children:  React.ReactNode }) => {
    const { data: session, status } = useSession();
    const [role, setRole] = useState<Role>("GUEST");

    useEffect(() => {
        if (status === "authenticated") {
            const userRole = session?.user?.role || "USER";
            setRole(userRole.toUpperCase() as Role);
        } else {
            setRole("GUEST");
        }
    }, [session, status]);

    return (
        <UserSessionContext.Provider
            value={{
                role,
                isAuthenticated: status === "authenticated",
                user: session?.user || null,
            }}
        >
            {children}
        </UserSessionContext.Provider>
    );
};

export const useUserSession = () => {
    const context = useContext(UserSessionContext);
    if (!context) throw new Error("useUserSession must be used within UserSessionProvider");
    return context;
};
