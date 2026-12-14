/** SnowUI — Tailwind v3 config
 *  Drop into your project as `tailwind.config.js`.
 *  Pair with the CSS variables defined in colors_and_type.css.
 */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,html}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Themed (flip in dark mode via CSS vars in colors_and_type.css)
        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)",
          hover:   "rgb(var(--brand-hover) / <alpha-value>)",
        },
        bg1: "rgb(var(--bg1) / <alpha-value>)",
        bg2: "rgb(var(--bg2) / <alpha-value>)",
        bg4: "#EDEEFC",
        bg5: "rgb(var(--bg5) / <alpha-value>)",

        // Fixed color styles
        purple:      "#C9B3ED",
        indigo:      "#9F9FF8",
        cyan:        "#A1E3CB",
        mint:        "#95A4FC",
        "blue-soft": "#CBDDFF",
        "green-soft":"#BAEDBD",
        "orange-soft":"#FFE5A0",
        "red-soft":  "#FFA5A5",
        yellow:      "#F1B44C",
        hero:        "#E5ECF6",

        // Status (dashboard)
        "status-progress": "#8A8CD9",
        "status-complete": "#4AA785",
        "status-pending":  "#59A8D4",
        "status-approved": "#FFC555",
      },
      fontFamily: {
        sans: ["Pretendard", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        // [size, lineHeight]
        xs:    ["12px", { lineHeight: "1.5"  }],
        sm:    ["14px", { lineHeight: "1.43" }],
        base:  ["16px", { lineHeight: "1.5"  }],
        lg:    ["18px", { lineHeight: "1.55" }],
        "2xl": ["24px", { lineHeight: "1.33" }],
        "5xl": ["48px", { lineHeight: "1.0"  }],
      },
      borderRadius: {
        sm:    "4px",
        md:    "8px",
        lg:    "12px",
        xl:    "16px",
        "2xl": "24px",
      },
      spacing: {
        // 4-multiple scale
        "1":  "4px",  "2":  "8px",  "3":  "12px", "4":  "16px",
        "5":  "20px", "6":  "24px", "7":  "28px", "8":  "32px",
        "10": "40px", "12": "48px", "20": "80px",
      },
      boxShadow: {
        sm: "0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10)",
        lg: "0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10)",
      },
      backdropBlur: {
        20: "20px",
        40: "40px",
      },
      transitionTimingFunction: {
        "in-out-soft": "cubic-bezier(0.4, 0, 0.2, 1)",
        snap:          "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
      transitionDuration: {
        fast:   "150ms",
        normal: "200ms",
        slow:   "300ms",
      },
    },
  },
  plugins: [],
};
