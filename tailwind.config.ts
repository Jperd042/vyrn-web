import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        smoke: "#101113",
        steel: "#9fb7c5",
        bone: "#f4f1ea",
        ash: "#b7b9bc"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      },
      boxShadow: {
        metal: "0 22px 70px rgba(159, 183, 197, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;