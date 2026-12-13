// Found solution in this thread
// https://github.com/radix-ui/primitives/discussions/1090

// Links to
// https://codesandbox.io/s/goofy-star-29mzkc?file=/src/App.tsx:853-871

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";

export function useMouse<T extends HTMLElement = HTMLElement>(
	options: { resetOnExit?: boolean } = { resetOnExit: false }
) {
	const [position, setPosition] = useState({ x: 0, y: 0 });

	const ref = useRef<T>(null);

	const setMousePosition = (event: MouseEvent<HTMLElement>) => {
		if (ref.current) {
			const rect = event.currentTarget.getBoundingClientRect();

			const x = Math.max(
				0,
				Math.round(event.pageX - rect.left - window.scrollX)
			);

			const y = Math.max(
				0,
				Math.round(event.pageY - rect.top - window.scrollY)
			);

			setPosition({ x, y });
		} else {
			setPosition({ x: event.clientX, y: event.clientY });
		}
	};

	const resetMousePosition = () => setPosition({ x: 0, y: 0 });

	useEffect(() => {
		const element = ref?.current ? ref.current : document;
		element.addEventListener("mousemove", setMousePosition as any);
		if (options.resetOnExit)
			element.addEventListener("mouseleave", resetMousePosition as any);

		return () => {
			element.removeEventListener("mousemove", setMousePosition as any);
			if (options.resetOnExit)
				element.removeEventListener("mouseleave", resetMousePosition as any);
		};
	}, [ref.current]);

	return { ref, ...position };
}
