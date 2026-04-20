"use client";

import dynamic from 'next/dynamic';
import { useState, type ChangeEvent } from 'react';
import { CommunityInput } from './CommunityInput';
import { useLemmyClient } from '@/hooks/useLemmyClient';

import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { CreatePost, LemmyHttp } from 'lemmy-js-client';
import { LemmyCommunity } from '@/types/LemmyCommunity';


const PostMDEditor = dynamic(() => import("./inner"), { ssr: false });


export function PostEditor() {
    const [title, setTitle] = useState<string>("");
    const [text, setText] = useState<string>("");
    const [imageFile, setImageFile] = useState<File | undefined>(undefined);
    const [communities, setCommunities] = useState<LemmyCommunity[]>([]);
    const { client } = useLemmyClient();

    if (client === undefined) {
        return <></>;
    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) {
            return;
        }

        setImageFile(file);
    }

    async function sendPost(client: LemmyHttp, image: File) {
        const img_res = await client.uploadImage({ image });

        const post: CreatePost = {
            name: title || "",
            body: text,
            url: img_res.url,
            community_id: 0
        };

        for (const comm of communities) {
            post.community_id = comm.id;
            await client.createPost(post);
        }
    }



    return <>
        <h3>Title</h3>
        <InputText value={title} onChange={(e) => setTitle(e.target.value)} />

        <h3>Communities</h3>
        <CommunityInput client={client} selected={communities} setSelected={setCommunities} />

        <h3>File</h3>
        <input type="file" className="p-button p-component" onChange={handleChange} />
        {imageFile && <img src={URL.createObjectURL(imageFile)} alt="Uploaded preview" />}

        <h3>Body</h3>
        <PostMDEditor setText={setText} inner_text={text} />
        <Button label="Submit" onClick={() => imageFile && sendPost(client, imageFile)} />
    </>;
}

