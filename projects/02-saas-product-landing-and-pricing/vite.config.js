import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    build: {
        target: "es2019",
        sourcemap: false,
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        {
                            name: "vendor",
                            test: /[\\/]node_modules[\\/]/,
                            minSize: 20000,
                            maxSize: 450000,
                            priority: 1,
                        },
                    ],
                },
            },
        },
    },
});
