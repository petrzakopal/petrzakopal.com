import type { Note } from "content-collections";
import { Link } from "react-router";

type NoteSummary = Pick<Note, "title" | "date" | "url">;

export const NoteCard = ({ note }: { note: NoteSummary }) => {
	const datePublished = new Date(note.date).toLocaleDateString("cs-CZ", {
		timeZone: "UTC",
	});

	return (
		<>
			<Link
				to={note.url}
				className="w-full flex flex-col text-start items-start justify-start text-black dark:text-light-white transition-all ease-in-out px-3 p-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200  dark:bg-neutral-900 dark:hover:bg-neutral-800"
			>
				<div className="w-full flex flex-row items-center justify-start">
					<div className="w-full md:space-x-2 flex md:flex-row flex-row items-center justify-start">
						<h2 className="text-base md:text-lg font-bold  w-full md:inline">
							{note.title}
							<time className="!font-normal text-zinc-400 text-base text-start inline whitespace-nowrap break-words">
								<sup className="ml-1 min-w-fit md:inline hidden">
									{datePublished}
								</sup>
								{/* Time on the mobile phone under the heading */}
								<span className="md:hidden flex text-sm mt-2">
									{datePublished}
								</span>
							</time>
						</h2>
					</div>
				</div>
			</Link>
		</>
	);
};
