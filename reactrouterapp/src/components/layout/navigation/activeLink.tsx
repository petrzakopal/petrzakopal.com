"use client";

import { LayoutGroup, motion } from "framer-motion";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useMouse } from "@/lib/useMouse";
import { useState, type ComponentPropsWithoutRef } from "react";
import { Link, useLocation } from "react-router";
import { cn } from "@/lib/cn";

const ActiveUnderline = motion<ComponentPropsWithoutRef<"div">>("div");

/**
 * @name ActiveLink
 * @description Only checks for path and renders the link
 */
export const ActiveLink = ({
    href,
    text,
    className,
}: {
    href: string;
    text: string;
    className: string;
}) => {
    let { pathname } = useLocation();
    if (pathname.includes("/notes/")) {
        pathname = "/notes";
    }
    const isActive = pathname === href;

    return (
        <>
            <Link
                className={cn(
                    "",
                    className,
                    isActive
                        ? "text-primary-accent underline underline-offset-2"
                        : "text-dark-black dark:text-light-white transition-colors ease-in-out"
                )}
                to={href}
            >
                {text}
            </Link>
        </>
    );
};

/**
 * @name ActiveLinkGroup
 * @description Renders navItems and framer motion underline div with motion. Checks if the pathname of url is the actual pathname and stylizes the link.
 */
const navItems = [
    { text: "Home", href: "/", visible: true },
    { text: "Notes", href: "/notes", visible: true },
    //{ text: "Projects", href: " ", visible: false },
];

export const ActiveLinkGroup = ({ }: {}) => {
    // For checking if the url pathname is the current pathname
    let { pathname } = useLocation();
    if (pathname.includes("/notes/")) {
        pathname = "/notes";
    }
    if (pathname.includes("/projects/")) {
        pathname = "/projects";
    }
    // Opening and closing tooltip
    const [isOpen, setIsOpen] = useState(false);

    // Custom react hook for getting the x and y position of a mouse on an element which is refferenced by ref={ref}
    const { ref, x, y } = useMouse<HTMLButtonElement>();

    return (
        <>
            <LayoutGroup>
                {navItems.map((item) => {
                    if (item.visible === true) {
                        return (
                            <Link
                                className={cn(
                                    "",
                                    pathname === item.href
                                        ? "text-primary-accent underline-offset-2 relative"
                                        : "text-dark-black dark:text-light-white dark:hover:text-zinc-300 hover:text-neutral-700"
                                )}
                                to={item.href}
                                key={item.text}
                            >
                                {item.text}
                                {item.href === pathname ? (
                                    <ActiveUnderline
                                        className="absolute h-[2px] top-6 inset-0 bg-primary-accent rounded-lg z-[1] w-full"
                                        layoutId="navbar"
                                        transition={{
                                            type: "spring",
                                            stiffness: 350,
                                            damping: 30,
                                        }}
                                    />
                                ) : null}
                            </Link>
                        );
                    } else {
                        return (
                            <TooltipProvider key={item.text}>
                                <Tooltip open={isOpen} onOpenChange={setIsOpen}>
                                    <TooltipTrigger
                                        ref={ref}
                                        className="items-start flex"
                                        onClick={() => {
                                            setIsOpen(true);
                                        }}
                                    >
                                        <Link
                                            className={cn(
                                                "",
                                                pathname === item.href
                                                    ? "text-primary-accent  underline-offset-2 relative"
                                                    : "text-dark-black dark:text-light-white dark:hover:text-zinc-300 hover:text-neutral-700",

                                                "hover:line-through cursor-not-allowed"
                                            )}
                                            to={item.href}
                                        >
                                            {item.text}
                                        </Link>
                                    </TooltipTrigger>
                                    {/* On a phone */}
                                    <TooltipContent
                                        alignOffset={x - 100}
                                        sideOffset={-y + 10}
                                        className="md:hidden flex"
                                    >
                                        <span>Not published.</span>
                                    </TooltipContent>
                                    {/* On a desktop */}
                                    <TooltipContent
                                        alignOffset={x}
                                        sideOffset={-y + 10}
                                        className="hidden md:flex"
                                    >
                                        <span>Not published.</span>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        );
                    }
                })}
            </LayoutGroup>
        </>
    );
};
