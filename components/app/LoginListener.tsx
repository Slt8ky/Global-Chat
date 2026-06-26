'use client';

import { useUser } from "@/context/UserProvider";
import { redirect, usePathname } from "next/navigation";
import { ReactNode, useEffect } from "react";

export function LoginListener({ children }: { children?: ReactNode }) {
    const { user } = useUser();
    
    const path = usePathname();

    useEffect(() => {
        if (!user && !path.startsWith('/login')) {
            redirect('/login')
        }

        if (user && path.startsWith('/login')) {
            redirect('/home')
        }
    }, []);

    return children;
}