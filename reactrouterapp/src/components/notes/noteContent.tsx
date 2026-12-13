import { SpaceY } from "@/components/utils/space";
import type { Note } from "content-collections";
import { MDXContent } from "@content-collections/mdx/react";

import { ZoomImage } from "../utils/imageZoom";
import { useEffect, useState } from "react";
import { Tweet } from "./tweet.client";
import { ExternalLink } from "../utils/externalLink";
import Pre from "./pre";

function EmbeddedTweet({ id }: { id: string }) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    return (
        <div className="w-fit mx-auto">
            {mounted ? <Tweet id={id} /> : <a href={`https://x.com/i/status/${id}`}>View post</a>}
        </div>
    );
}

const mdxComponents = {
    Image: ZoomImage,
    ImageGrid: ({ children }: { children: React.ReactNode }) => (
        <div className="w-full grid grid-cols-3 gap-5">{children}</div>
    ),

    Tweet: EmbeddedTweet,
    pre: Pre,

    ExternalLink,
};

type Article = Pick<Note, "title" | "date"> & { code: string };

export const NoteContent = ({ note }: { note: Article }) => {
    const datePublished = new Date(note.date).toLocaleDateString("cs-CZ", {
        timeZone: "UTC",
    });

    return (
        <article className="w-full flex flex-col justify-center py-8">
            <div className="w-full text-start flex md:flex-row flex-col md:space-x-2">
                <h1 className="text-start text-3xl md:text-4xl font-bold">
                    {note.title}
                </h1>
                <time
                    dateTime={note.date}
                    className="text-zinc-400 text-start min-w-fit"
                >
                    <sup className="hidden md:flex text-sm">{datePublished}</sup>
                    <span className="md:hidden flex">{datePublished}</span>
                </time>
            </div>
            <SpaceY mt={"mt-8"} />
            <div className="space-y-5 leading-7 text-justify note-body">
                <MDXContent
                    code={note.code}
                    components={mdxComponents}
                />
            </div>
        </article>
    );
};
