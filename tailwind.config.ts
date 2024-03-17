import defaultTheme from "tailwindcss/defaultTheme";
import typography from "@tailwindcss/typography";
import { parkwindPlugin } from "@park-ui/tailwind-plugin";
import plugin from "tailwindcss/plugin";
import { CSSRuleObject } from "tailwindcss/types/config";

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    screens: {
      xs: "375px",
      ...defaultTheme.screens,
    },
    container: {
      center: true,
      padding: "4vw",
      screens: {
        "2xl": "1860px",
      },
    },
    extend: {
      gridTemplateAreas: {
        layout: ["e a p", "i d p", "w w i2"],
        layout_mobile: ["e e", "i i", "w i2", "d d", "a a"],
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
        cal: ["Cal\\ Sans", ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        "2xs": "0.825rem",
        "3xs": "0.625rem",
        "4xs": "0.5rem",
      },
      colors: {
        brand: {
          "teal-dark": "#004249",
          "teal-light": "#09757A",
          "teal-lighter": "#D8EFEF",
          "teal-lightest": "#a6fff8",
          charcoal: "#111111",
          "charcoal-light": "#2B2B2B",
          gray: "#BAC0C3",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    typography(),
    require("tailwindcss-animate"),
    // require("@savvywombat/tailwindcss-grid-areas"),
    // parkwindPlugin,
    // add clickable custom class to tailwindcss utility
    //     .clickable {
    //     opacity: 1;
    //     transition: 250ms ease-in-out;
    //     position: relative;
    //     overflow: hidden;
    //     transform: translate3d(0,0,0)
    // }

    // .clickable:hover {
    //     opacity: .75;
    //     transition: 250ms ease-in-out
    // }

    // .clickable:after {
    //     content: "";
    //     display: block;
    //     position: absolute;
    //     width: 100%;
    //     height: 100%;
    //     top: 0;
    //     left: 0;
    //     pointer-events: none;
    //     background-image: radial-gradient(circle,#fff 10%,transparent 10.01%);
    //     background-repeat: no-repeat;
    //     background-position: 50%;
    //     transform: scale(10,10);
    //     opacity: 0;
    //     transition: transform .5s,opacity 1s
    // }

    // .clickable:active:after {
    //     transform: scale(0,0);
    //     opacity: .3;
    //     transition: 0s
    // }

    plugin(({ addUtilities }) => {
      const newUtilities: CSSRuleObject = {
        ".clickable": {
          opacity: "1",
          transition: "250ms ease-in-out",
          position: "relative",
          overflow: "hidden",
          transform: "translate3d(0,0,0)",
        },
        ".clickable:hover": {
          opacity: ".75",
          transition: "250ms ease-in-out",
        },
        ".clickable:after": {
          content: '""',
          display: "block",
          position: "absolute",
          width: "100%",
          height: "100%",
          top: "0",
          left: "0",
          "pointer-events": "none",
          "background-image":
            "radial-gradient(circle,#fff 10%,transparent 10.01%)",
          "background-repeat": "no-repeat",
          "background-position": "50%",
          transform: "scale(10,10)",
          opacity: "0",
          transition: "transform .5s,opacity 1s",
        },
        ".clickable:active:after": {
          transform: "scale(0,0)",
          opacity: ".3",
          transition: "0s",
        },
      };

      addUtilities(newUtilities);
    }),
  ],
};
