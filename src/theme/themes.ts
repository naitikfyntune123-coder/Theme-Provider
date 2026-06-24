import type { Theme } from "./types";

export const themes: Theme[] = [
  {
    name: "primary",
    
    colors: {
      primary: "#2563EB", // Blue
      secondary: "#64748B", // Slate
      background: "#FFFFFF",
      text: "#111827",
    },
  },
  {
    name: "secondary",
    colors: {
      primary: "#16A34A", // Green
      secondary: "#4ADE80",
      background: "#F8FAFC",
      text: "#1E293B",
    },
  },
  {
    name: "third",
    colors: {
      primary: "#9333EA", // Purple
      secondary: "#EC4899", // Pink
      background: "#FAFAFA",
      text: "#18181B",
    },
  },
];