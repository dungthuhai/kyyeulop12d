import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Bảng màu Sky Blue & White
        skyblue: "#8EBBD9", // Sky Blue — màu nhấn chính
        skydeep: "#5E93BC", // sắc sky đậm hơn — chữ/link nhấn (đảm bảo tương phản trên nền trắng)
        cloud: "#EAF4FA", // Cloud Blue — nền section
        ocean: "#24445B", // Deep Ocean — chữ chính, nền footer
        softblue: "#C6DDEC", // Soft Blue — viền, đường kẻ
        grey: "#A7B9C8", // Cloud Grey — chữ phụ, trang trí
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"], // Playfair Display — heading
        script: ["var(--font-script)", "cursive"], // Great Vibes — chữ viết tay
        body: ["var(--font-body)", "system-ui", "sans-serif"], // Be Vietnam Pro — nội dung
      },
      boxShadow: {
        soft: "0 1px 3px rgba(36,68,91,.08), 0 8px 24px rgba(36,68,91,.10)",
        "soft-lg": "0 2px 8px rgba(36,68,91,.10), 0 20px 48px rgba(36,68,91,.16)",
        glow: "0 0 18px rgba(142,187,217,.7)",
      },
    },
  },
  plugins: [],
};
export default config;
