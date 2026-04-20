"use client";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import { createContext, PropsWithChildren } from "react";

export type UserData = {
    user_instance: string | undefined,
    user_token: string | undefined,
};

export const lemmyContext = createContext<UserData>({
    user_instance: undefined,
    user_token: undefined
});

export function LemmyContext(props: PropsWithChildren) {
    const [instance, setInstance] = useLocalStorage("instance", "");
    const [token, setToken] = useLocalStorage("token", "");

    return <>
        <lemmyContext.Provider value={
            {
                user_instance: instance,
                user_token: token
            }
        }>
            {props.children}
        </lemmyContext.Provider>
    </>;
}