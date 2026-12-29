export const theme = {
  ground: "#FFFFFF",
  ground2: "#F6F6F3",
  ink: "#101010",
  ink2: "#4A4A46",
  ink3: "#6B6B66",
  line: "#E6E6E1",
  lineStrong: "#101010",
  mark: "#F2E438",
  onMark: "#101010",
  good: "#1B7F4D",
  warn: "#B45309",
  bad: "#B91C1C",
} as const;
export type Theme = typeof theme;

export const darkTheme: Record<keyof Theme, string> = {
  ground: "#141413",
  ground2: "#1D1D1B",
  ink: "#F2F2EE",
  ink2: "#BDBDB6",
  ink3: "#94948D",
  line: "#33332F",
  lineStrong: "#F2F2EE",
  mark: "#F2E438",
  onMark: "#101010",
  good: "#4CC38A",
  warn: "#F0A04B",
  bad: "#F87171",
};
