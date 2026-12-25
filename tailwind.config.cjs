// Rebuild with npx tailwindcss@3.4.17 -c tailwind.config.cjs -o assets/tailwind.css --minify
module.exports = {
    content: ["./index.html"],
    theme: {
        extend: {
            fontFamily: { sans: ["Sora", "sans-serif"] },
            boxShadow: { neon: "0 10px 40px -18px rgba(59,130,246,0.65)" }
        }
    }
};
