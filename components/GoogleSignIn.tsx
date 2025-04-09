"use client";

import React, {useEffect} from 'react';
import {signIn, signOut, useSession} from "next-auth/react";
import { useRouter } from 'next/navigation'


const GoogleSignIn = () => {
    const {data: session, status} = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === "authenticated") {
            router.push("/dashboard");
        }
    }, [status, router]);

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/my-account");
        }
    }, [status, router]);

    if (session && session.user) {
        return (
            <div className="flex gap-4 ml-auto">
              <p className="text-text_green">{session.user.name}</p>
                <button onClick={() => signOut()} className="text-text_green">Sign Out</button>
            </div>
        );
    }

    return (
        <button onClick={() => signIn()} className="text-text_green">
            SignIn
        </button>
    );
};

export default GoogleSignIn;