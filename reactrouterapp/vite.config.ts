import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import path from 'path';
import contentCollections from "@content-collections/vite";


export default defineConfig(({ mode, command }) => {
    //const env = loadEnv(mode, process.cwd())
    const isProduction = mode === "production";
    return {
        plugins: [
            //ignoreWellKnownRequests(),
            tailwindcss(),
            reactRouter(),
            contentCollections(),
        ],
        resolve: {
            alias: {
                '@': path.resolve(import.meta.dirname, 'src'),
                //'@repo/packages': path.resolve(import.meta.dirname, './../../packages/'),
                //"react-dom/server": command === "build" ? "react-dom/server.node" : "",
                'file-type': 'file-type/node',
                tsconfigPaths: "true",
            }
        },
        ssr: {
        },
        build: {
            //ssr: "./src/entry-server.jsx", // Enable SSR build
            rollupOptions: {
                //external: ["zod"]
            }
        },
        optimizeDeps: {
            //include: ["zod"]
        },
        esbuild: isProduction ? {
            drop: ["console", "debugger"],
        } : undefined,
        clearScreen: false,
        // only for dev server
        //server: {
        //    port: env.VITE_DEV_HOST_PORT,
        //    host: env.VITE_DEV_HOST_URL
        //}
    }
});
