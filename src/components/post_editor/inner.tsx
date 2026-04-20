"use client";

import MDEditor from "@uiw/react-md-editor";

export type PostEditorInnerProps = {
    inner_text: string | undefined,
    setText: (val: string|undefined) => void;
};

export default function PostEditorInner(props: PostEditorInnerProps) {


    return <>
        <MDEditor
            value={props.inner_text}
            onChange={(val) => props.setText(val)}
        />
        {/* <MDEditor.Markdown source={props.inner_text} style={{ whiteSpace: 'pre-wrap' }} /> */}
    </>;
}