import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import { z } from "zod";

import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

import { Theme } from "./src/styles/rehype/theme";

export const Note = defineCollection({
    name: "notes",
    directory: "content/notes",
    include: "**/*.mdx",

    schema: z.object({
        title: z.string(),
        date: z.coerce.date().transform(date => date.toISOString()),
        tags: z.array(z.string()).optional(),
        description: z.string().optional(),
        authors: z.array(z.string()).optional(),
        visible: z.boolean().default(true),
        content: z.string(),
    }),

    transform: async (note, context) => {
        const code = await compileMDX(context, note, {
            rehypePlugins: [
                [rehypePrettyCode, { theme: Theme }],
                rehypeSlug,
                [rehypeAutolinkHeadings, { behavior: "wrap" }],
            ],
        });

        return {
            ...note,
            url: `/notes/${note._meta.path}`,
            body: {
                raw: note.content,
                code,
            },
        };
    },
});

export default defineConfig({
    content: [Note],
});
