export type SiteTheme = "studio" | "game";

export function themeFromCategory(category: string | null | undefined): SiteTheme {
  if (category === "oil" || category === "traditional") return "studio";
  return "game";
}

export function applySiteTheme(theme: SiteTheme) {
  if (typeof document === "undefined") return;
  const body = document.body;
  body.classList.remove("world-studio", "world-game");
  body.classList.add(theme === "studio" ? "world-studio" : "world-game");
}
