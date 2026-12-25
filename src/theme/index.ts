"use client";

import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface TypographyVariants {
    display: React.CSSProperties;
    intro: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    display?: React.CSSProperties;
    intro?: React.CSSProperties;
  }
  interface Palette {
    sky: { main: string; light: string };
    sand: { main: string; dark: string };
  }
  interface PaletteOptions {
    sky?: { main: string; light: string };
    sand?: { main: string; dark: string };
  }
}
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    display: true;
    intro: true;
  }
}

const heading = "var(--font-heading), sans-serif";
const body = "var(--font-body), sans-serif";

// xs = phone, sm = tablet, md = desktop.
const breakpoints = { values: { xs: 0, sm: 768, md: 1100, lg: 1280, xl: 1536 } };
const tablet = `@media (min-width:${breakpoints.values.sm}px)`;
const desktop = `@media (min-width:${breakpoints.values.md}px)`;

// Teal and cream are sampled from the logo; the accent comes from the rattan and wood in the house.
const theme = createTheme({
  cssVariables: true,
  breakpoints,
  spacing: 5,
  shape: { borderRadius: 5 },
  palette: {
    primary: { main: "#225d5c", contrastText: "#ffffff" },
    secondary: { main: "#a8642f", contrastText: "#ffffff" },
    background: { default: "#fefcf9", paper: "#ffffff" },
    text: { primary: "#1b3f3f", secondary: "#225d5c", disabled: "#a5b4b2" },
    divider: "#ebe4d9",
    sky: { main: "#f5ede3", light: "#faf5ee" },
    sand: { main: "#f5ede3", dark: "#dba976" },
  },
  typography: {
    fontFamily: body,
    // Phones run at 90% of the desktop text size.
    body1: { fontSize: 14.4, lineHeight: "20.25px", letterSpacing: "-0.01em", [tablet]: { fontSize: 16, lineHeight: "22.5px" } },
    body2: { fontSize: 14, lineHeight: "20px" },
    h1: { fontFamily: heading, fontWeight: 800, fontSize: 45, lineHeight: 1, textTransform: "uppercase", [tablet]: { fontSize: 54 }, [desktop]: { fontSize: 61 } },
    h2: { fontFamily: heading, fontWeight: 800, fontSize: 30.1, lineHeight: 1, letterSpacing: "-0.012em", textTransform: "uppercase", [tablet]: { fontSize: 40 }, [desktop]: { fontSize: 46 } },
    h3: { fontFamily: heading, fontWeight: 700, fontSize: 16.2, lineHeight: 1.2, textTransform: "uppercase", [tablet]: { fontSize: 17 } },
    h4: { fontFamily: heading, fontWeight: 700, fontSize: 10.8, lineHeight: 1.4, letterSpacing: "0.02em", textTransform: "uppercase", [tablet]: { fontSize: 12 } },
    intro: { fontFamily: heading, fontWeight: 700, fontSize: 33.6, lineHeight: 1, textTransform: "uppercase", [tablet]: { fontSize: 46 }, [desktop]: { fontSize: 52, lineHeight: "51px", letterSpacing: "-0.022em" } },
    display: { fontFamily: heading, fontWeight: 800, fontSize: "min(51.5px, 13vw)", lineHeight: 1, letterSpacing: "-0.015em", textTransform: "uppercase", [tablet]: { fontSize: 90, letterSpacing: "-0.04em" }, [desktop]: { fontSize: 120, letterSpacing: "-0.07em" } },
    button: { fontFamily: heading, fontWeight: 700, fontSize: 10.8, letterSpacing: "0.02em", textTransform: "uppercase", [tablet]: { fontSize: 12 } },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: "smooth", WebkitFontSmoothing: "antialiased" },
        body: { overflowX: "clip" },
        a: { color: "inherit", textDecoration: "none" },
        "ul,ol": { listStyle: "none", margin: 0, padding: 0 },
        ":focus-visible": { outline: "2px solid #2b7f7c", outlineOffset: 2 },
        "@media (prefers-reduced-motion: reduce)": {
          html: { scrollBehavior: "auto" },
          "*, *::before, *::after": { animationDuration: "0.01ms !important", animationIterationCount: "1 !important", transitionDuration: "0.01ms !important" },
        },
      },
    },
    MuiTypography: { defaultProps: { variantMapping: { display: "h1", intro: "h2" } } },
    MuiButtonBase: { defaultProps: { disableRipple: true }, styleOverrides: { root: { fontFamily: "inherit", letterSpacing: "inherit" } } },
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: 100, minHeight: 50 } } },
  },
});

export default theme;
