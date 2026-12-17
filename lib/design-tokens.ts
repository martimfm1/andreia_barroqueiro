export const designTokens = {
  colors: {
    primary: "#D7B34B", highlight: "#A77D2B", light: "#EBD58B",
    dark: "#1D1A15", background: "#FFFEFC", white: "#FFFFFF",
    text: "#1D1A15", muted: "#70685B", border: "rgba(29, 26, 21, 0.2)",
  },
  typography: {
    display: '"Cormorant Garamond", Georgia, serif',
    body: '"DM Sans", Arial, sans-serif',
    editorial: '"Cormorant Garamond", Georgia, serif',
  },
  distribution: { lightSurfaces: "55%", goldFamily: "25%", darkAndText: "15%", accent: "5%" },
  motion: { micro: "100ms", fast: "180ms", standard: "260ms", emphasis: "360ms", easing: "cubic-bezier(.2, .8, .2, 1)" },
  layout: { contentMax: "1440px", touchTargetMin: "44px", headerHeight: "82px" },
} as const;
