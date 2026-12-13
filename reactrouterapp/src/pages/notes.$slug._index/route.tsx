import { allNotes } from "content-collections";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router";
import { NoteContent } from "@/components/notes/noteContent";
import { SpaceY } from "@/components/utils/space";
import { pageMeta } from "@/lib/pageMeta";
import type { Route } from "./+types/route";

export function loader({ params }: Route.LoaderArgs) {
    const note = allNotes.find(note => note._meta.path === params.slug);
    if (!note) throw new Response("Note not found", { status: 404 });

    const { title, date, description, authors, url, body, visible } = note;

    if (visible == false) {
        throw new Response("Note not found", { status: 404 })
    }

    return { title, date, description, authors, url, code: body.code };
}

export function meta({ loaderData }: Route.MetaArgs) {
    return loaderData ? pageMeta(loaderData) : [{ title: "Note not found" }];
}

export default function NotePage({ loaderData }: Route.ComponentProps) {
    return (
        <>
            <NoteContent note={loaderData} />
            <SpaceY mt="mt-14" />
            <Link
                to="/notes"
                className="w-fit flex items-center px-3 py-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 font-semibold"
            >
                <ChevronLeft className="size-5 mr-1.5" />
                Back to Notes
            </Link>
        </>
    );
}
