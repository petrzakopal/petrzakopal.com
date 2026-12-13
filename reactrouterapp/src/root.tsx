import {
    isRouteErrorResponse,
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
} from "react-router";

import "./index.css";
import type { Route } from "./+types/root";
import { SpaceY } from "@/components/utils/space";
import { Navbar } from "@/components/layout/navigation/navbar";
import { ThemeProvider } from "@/components/ui/themeProvider";
import TweemojiHandler from "@/components/scripts/tweemojihandler";
import { Footer } from "@/components/layout/footer/footer";
import { CommandMenu } from "@/components/utils/commandMenu";

export const links: Route.LinksFunction = () => [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
    },
    {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,100..700;1,100..700&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
    },
    { rel: "icon", href: "/favicons/favicon.ico", sizes: "any" },

    // Apple touch icons
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-57x57.png", sizes: "57x57" },
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-60x60.png", sizes: "60x60" },
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-72x72.png", sizes: "72x72" },
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-76x76.png", sizes: "76x76" },
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-114x114.png", sizes: "114x114" },
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-120x120.png", sizes: "120x120" },
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-144x144.png", sizes: "144x144" },
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-152x152.png", sizes: "152x152" },
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-167x167.png", sizes: "167x167" },
    { rel: "apple-touch-icon", href: "/favicons/apple-touch-icon-180x180.png", sizes: "180x180" },

    // Standard icons
    { rel: "icon", href: "/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    { rel: "icon", href: "/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    { rel: "icon", href: "/favicons/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    { rel: "icon", href: "/favicons/favicon-128x128.png", sizes: "128x128", type: "image/png" },
    { rel: "icon", href: "/favicons/favicon-196x196.png", sizes: "196x196", type: "image/png" },

    // Android Chrome icons
    { rel: "icon", href: "/favicons/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    { rel: "icon", href: "/favicons/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },

    // Microsoft tiles
    { rel: "msapplication-TileImage", href: "/favicons/mstile-70x70.png" },
    { rel: "msapplication-TileImage", href: "/favicons/mstile-144x144.png" },
    { rel: "msapplication-TileImage", href: "/favicons/mstile-150x150.png" },
    { rel: "msapplication-TileImage", href: "/favicons/mstile-310x150.png" },
    { rel: "msapplication-TileImage", href: "/favicons/mstile-310x310.png" },
];

export function Layout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta
                    name="theme-color"
                    content={"bg-light-white dark:bg-dark-black"}
                    id="theme-color"
                />
                <Meta />
                <Links />
            </head>
            <body>
                <main>
                    <div
                        className={`flex w-full flex-col items-center overflow-auto px-5 bg-light-white dark:bg-dark-black min-h-screen `}
                    >
                        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                            <TweemojiHandler />
                            <div className="w-full lg:w-inside-full flex flex-col">
                                <Navbar />
                                {children}
                            </div>
                            <SpaceY mt={"lg:mt-24 mt-14"} />
                            <Footer />
                            <CommandMenu />
                        </ThemeProvider>
                    </div>
                </main>
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
}

export default function App() {
    return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
    let message = "Oops!";
    let details = "An unexpected error occurred.";
    let stack: string | undefined;

    if (isRouteErrorResponse(error)) {
        message = error.status === 404 ? "404" : "Error";
        details =
            error.status === 404
                ? "The requested page could not be found."
                : error.statusText || details;
    } else if (import.meta.env.DEV && error && error instanceof Error) {
        details = error.message;
        stack = error.stack;
    }

    return (
        <main className="pt-16 p-4 container mx-auto">
            <h1>{message}</h1>
            <p>{details}</p>
            {stack && (
                <pre className="w-full p-4 overflow-x-auto">
                    <code>{stack}</code>
                </pre>
            )}
        </main>
    );
}
