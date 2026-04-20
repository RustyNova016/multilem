
import { setState } from "@/types/react";
import { LemmyHttp } from "lemmy-js-client";
import { useEffect, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { useBrowserStorage } from "./useBrowserStorage";

export type lemmyClientData = {
    setInstance: setState<string>,
    setToken: setState<string>,
    client: LemmyHttp | undefined;
};

export function useLemmyClient(): lemmyClientData {
    const [instance, setInstance] = useBrowserStorage("instance", "", "localStorage");
    const [token, setToken] = useBrowserStorage("token", "", "localStorage");

    let client;

    if (instance !== undefined && token !== undefined && token !== "") {
        client = new LemmyHttp(`https://${instance}`);
        client.setHeaders({ Authorization: `Bearer ${token}` });
    }

    const context: lemmyClientData = {
        setInstance: setInstance,
        client: client,
        setToken: setToken,
    };

    return context;
}

