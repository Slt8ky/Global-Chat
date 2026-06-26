'use client';

import { ERROR } from "@/lib/constant";
import { UserData } from "@/lib/types";
import { extractUser } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useState } from "react";

type UserContextData = {
    user: UserData | null,
    setUser: Dispatch<SetStateAction<UserData | null>>
};

const UserContext = createContext<UserContextData>({} as UserContextData);

export const useUser = () => {
    const context = useContext(UserContext);
    return context;
};

export function UserProvider({ children }: { children?: ReactNode }) {
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState<UserData | null>(null);

    useEffect(() => {
        (async () => {
            const userResponse = await createClient().auth.getUser();

            if (userResponse) {
                setUser(extractUser(userResponse));
            } else {
                throw Error(ERROR.PROVIDER_ERROR);
            }

            setLoading(true);
        })()
    }, []);

    return (
        <div>
            <UserContext.Provider value={{ user, setUser }}>
                {loading && children}
            </UserContext.Provider>
        </div>
    )
}