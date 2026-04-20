// "use client";

// import { useLocalStorage } from "@/hooks/useLocalStorage";
// import { setState } from "@/types/react";
// import { LemmyHttp } from "lemmy-js-client";
// import { createContext, PropsWithChildren } from "react";

// export type lemmyClientContext = {
//     setInstance: setState<string>,
//     setToken: setState<string>,
//     client: LemmyHttp | undefined;
// };


// export const lemmyClientContext = createContext<lemmyClientContext>({
//     setInstance: () => {},
//     setToken: () => { },
//     client: undefined
// });

// export function LemmyContext(props: PropsWithChildren) {
//     const [instance, setInstance] = useLocalStorage("instance", "");
//     const [token, setToken] = useLocalStorage("token", "");

//     let context: Lemm = {}

//     if (instance === undefined)

//         let client = new LemmyHttp(`https://${data.get('instance')?.toString() || ""}`);

//     return <>
//         <lemmyContext.Provider value={
//             {
//                 user_instance: instance,
//                 user_token: token
//             }
//         }>
//             {props.children}
//         </lemmyContext.Provider>
//     </>;
// }