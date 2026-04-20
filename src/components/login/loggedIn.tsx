"use client";

import { useLemmyClient } from "@/hooks/useLemmyClient";
import { LoginForm } from "./LoginForm";

export function LoggedIn() {
    const { client } = useLemmyClient();

    if (client === undefined) {
        return <LoginForm />;
    }

    return <>
        Logged in
    </>;
}