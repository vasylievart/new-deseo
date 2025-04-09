"use client";

import React, { useState, useEffect, ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Disclaimer from "@/components/Disclaimer";
import { FilterProvider } from "@/utils/FilterContext";
import { UserSessionProvider } from "@/utils/UserSessionContext";

interface ClientLayoutProps {
    children: ReactNode;
}

const ClientLayout: React.FC<ClientLayoutProps> = ({ children }) => {
    const [cartId, setCartId] = useState<number | null>(null);
    console.log("Received cartId in Header", cartId);

    useEffect(() => {
        const storedCartId = localStorage.getItem('cartId');
        if (storedCartId) {
            setCartId(parseInt(storedCartId));
        }
    }, []);

    const updateCartId = (newCartId: number | null) => {
        setCartId(newCartId);
        if (newCartId) {
            localStorage.setItem('cartId', newCartId.toString());
        } else {
            localStorage.removeItem('cartId');
        }
    };

    return (
        <FilterProvider>
            <UserSessionProvider>
                <Disclaimer />
                <Header />
                <main>
                    {React.cloneElement(children, { onCartIdChange: updateCartId })}
                </main>
                <Footer />
            </UserSessionProvider>
        </FilterProvider>
    );
};

export default ClientLayout;