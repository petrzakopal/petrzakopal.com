import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";

export function CommandMenu() {
	const [open, setOpen] = useState(false);
	const navigate = useNavigate();
	const { theme, setTheme } = useTheme();

	useEffect(() => {
		function toggleMenu(event: KeyboardEvent) {
			if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
				event.preventDefault();
				setOpen(current => !current);
			}
		}

		document.addEventListener("keydown", toggleMenu);
		return () => document.removeEventListener("keydown", toggleMenu);
	}, []);

	const groups = [
		{
			label: "Pages",
			items: [
				{ label: "Home", run: () => navigate("/") },
				{ label: "Notes", run: () => navigate("/notes") },
			],
		},
		{
			label: "Set Theme",
			items: ["Dark", "Light", "System"]
				.filter(label => label === "System" || label.toLowerCase() !== theme)
				.map(label => ({ label, run: () => setTheme(label.toLowerCase()) })),
		},
	];

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent showCloseButton={false}>
				<DialogTitle className="sr-only">Commands</DialogTitle>
				<Command label="Commands">
					<CommandInput autoFocus placeholder="Type a command or search..." />
					<CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
						{groups.map(group => (
							<CommandGroup key={group.label} heading={group.label}>
								{group.items.map(item => (
									<CommandItem
										key={item.label}
										value={item.label}
										onSelect={() => {
											setOpen(false);
											item.run();
										}}
									>
										{item.label}
									</CommandItem>
								))}
							</CommandGroup>
						))}
					</CommandList>
				</Command>
				<DialogClose className="justify-self-end text-xs text-muted-foreground">
					Commands <kbd>⌘ K</kbd>
				</DialogClose>
			</DialogContent>
		</Dialog>
	);
}
