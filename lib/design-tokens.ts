export const designTokens = {
  colors: {
    primary: "#E3C26A",
    highlight: "#A971F2",
    light: "#CFB980",
    dark: "#574A28",
    background: "#FFFBFA",
    white: "#FFFFFF",
    text: "#24211D",
    muted: "#766F65",
    border: "rgba(87, 74, 40, 0.18)",
  },
  typography: {
    display: '"Cormorant Garamond", Georgia, serif',
    body: '"DM Sans", Arial, sans-serif',
    editorial: '"Cormorant Garamond", Georgia, serif',
  },
  distribution: {
    lightSurfaces: "55%",
    goldFamily: "25%",
    darkAndText: "15%",
    accent: "5%",
  },
  motion: {
    micro: "100ms",
    fast: "180ms",
    standard: "260ms",
    emphasis: "360ms",
    easing: "cubic-bezier(.2, .8, .2, 1)",
  },
  layout: {
    contentMax: "1440px",
    touchTargetMin: "44px",
    headerHeight: "82px",
  },
} as const;
