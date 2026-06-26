'use client';

import { HomeTabs } from "@/components/app/HomeTabs";
import { useUser } from "@/context/UserProvider";

export default function Page() {
    const { user, setUser } = useUser();

    return (
        <div className="w-full h-dvh flex p-30">
            {user && <HomeTabs {...{ user, setUser }}></HomeTabs>}
        </div>
    )
}