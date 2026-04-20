"use client";
import { lemmyContext } from '@/contexts/lemmyContext';
import { useLemmyClient } from '@/hooks/useLemmyClient';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { LemmyHttp, Login } from 'lemmy-js-client';
import { SubmitEvent, use, useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';

export function LoginForm() {
    const { client, setInstance, setToken } = useLemmyClient();

    async function handleForm(data: FormData) {
        const instance = data.get('instance')?.toString() || "";
        const username = data.get('username')?.toString() || "";
        const password = data.get('password')?.toString() || "";
        const token = await get_token(instance, username, password) || "";

        setInstance(instance);
        setToken(token);
    }


    return <>
        <form action={handleForm}>
            <div>
                <input name="instance"
                    placeholder='Instance' />

                <input name="username"
                    placeholder='Username or Email' />

                <input type='password'
                    name="password"
                    placeholder='password' />

                {client !== undefined ? <>Logged in</> : <></>}

                <SubmitButton />
            </div>
        </form>
    </>;
}




function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button type="submit" disabled={pending}>
            {pending ? "Submitting..." : "Submit"}
        </button>
    );
}

async function submitForm(data: FormData) {
    const instance = data.get('instance')?.toString() || "";
    localStorage.setItem('instance', JSON.stringify(instance));

    const client = new LemmyHttp(`https://${data.get('instance')?.toString() || ""}`);
    const loginForm: Login = {
        username_or_email: data.get('username')?.toString() || "",
        password: data.get('password')?.toString() || "",
    };

    console.log(client, loginForm);

    const token = await client.login(loginForm);
    localStorage.setItem('token', JSON.stringify(token.jwt) || "");
}

async function get_token(instance: string, user: string, password: string): Promise<string | undefined> {
    const client = new LemmyHttp(`https://${instance}`);
    const loginForm: Login = {
        username_or_email: user,
        password: password,
    };

    return (await client.login(loginForm)).jwt;
}

// export function LoginBox() {
//     const [instance, setInstance] = useState("");
//     const [username, setUsername] = useState("");
//     const [password, setPassword] = useState("");

//     const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
//         e.preventDefault();

//         const client = new LemmyHttp(`https://${instance}`);

//         const loginForm: Login = {
//             username_or_email: username,
//             password: password,
//         };

//         let token = client.login(loginForm);
//     };

//     return <>
//         <form onSubmit={handleSubmit}>
//             <input name="instance"
//                 placeholder='Instancesd'
//                 onChange={(e) => setInstance(e.target.value)}
//                 value={instance} />

//             <input name="username"
//                 placeholder='Username or Email'
//                 onChange={(e) => setUsername(e.target.value)}
//                 value={username} />

//             <input type='password'
//                 name="password"
//                 placeholder='password'
//                 onChange={(e) => setPassword(e.target.value)}
//                 value={password} />

//             <button type="submit">Submit</button>
//         </form>
//     </>;
// }

