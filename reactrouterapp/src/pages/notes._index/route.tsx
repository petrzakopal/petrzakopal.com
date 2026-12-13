import { allNotes } from "content-collections";
import { PageTitle } from "@/components/layout/navigation/pageTitle";
import { NoteCard } from "@/components/notes/noteCard";
import { SpaceY } from "@/components/utils/space";
import { pageMeta } from "@/lib/pageMeta";
import type { Route } from "./+types/route";

export function meta() {
    return pageMeta({
        title: "Notes – Petr Zakopal",
        description: "Notes of an engineering student.",
        url: "/notes",
    });
}

export function loader() {
    return allNotes
        .filter(note => note.visible)
        .map(({ title, date, url }) => ({ title, date, url }));
}

export default function Notes({ loaderData }: Route.ComponentProps) {
    return (
        <>
            <PageTitle title="Notes" />
            <SpaceY mt="mt-8" />
            <div className="w-full flex flex-col space-y-3">
                {loaderData.map(note => <NoteCard key={note.url} note={note} />)}
            </div>
        </>
    );
}
