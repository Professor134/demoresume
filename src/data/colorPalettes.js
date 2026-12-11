export const colorPalettes = [
  { id: "midnight-champagne", label: "Midnight · ivory · champagne", base: "#111827", surface: "#F7F5F0", accent: "#C2A05A" },
  { id: "ink-coral", label: "Ink navy · pearl · coral", base: "#141B2D", surface: "#F4F1EA", accent: "#FF5A4E" },
  { id: "jet-cherry", label: "Jet black · smoke gray · cherry red", base: "#0B0B0C", surface: "#8A8D93", accent: "#C81023" },
  { id: "forest-orange", label: "Forest · white · orange", base: "#0F5C45", surface: "#FFFFFF", accent: "#F28C28" },
  { id: "navy-amber", label: "Pearl · navy · amber", base: "#14213D", surface: "#F1ECE3", accent: "#FFB020" },
  { id: "graphite-mint", label: "Graphite · slate · mint", base: "#1D1E22", surface: "#94A3B8", accent: "#5EF0B8" },
  { id: "sage-green", label: "Sage · sand · olive", base: "#A5A79B", surface: "#E8D2B5", accent: "#599007" },
  { id: "black-gold", label: "Black · sage · gold", base: "#050506", surface: "#7D8B5E", accent: "#D9A53A" },
  { id: "sky-blush", label: "Sky · lavender · blush", base: "#8BB9F0", surface: "#E9E8F8", accent: "#F5B693" },
  { id: "stone-wine", label: "Stone · sand · wine", base: "#B7A89A", surface: "#E8DCC6", accent: "#722F37" },
];

export function getColorPalette(site = {}) {
  const palettes = [...colorPalettes, ...(Array.isArray(site.customPalettes) ? site.customPalettes : [])];
  return palettes.find((palette) => palette.id === site.colorPaletteId)
    ?? colorPalettes.find((palette) => palette.id === "midnight-champagne");
}

export function getPaletteContrastColor(hex) {
  if (!/^#[\da-f]{6}$/i.test(hex ?? "")) return "#F4F4F5";
  const channels = hex.slice(1).match(/.{2}/g).map((channel) => Number.parseInt(channel, 16) / 255);
  const luminance = channels
    .map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
  return luminance > 0.179 ? "#0B0B0C" : "#F4F4F5";
}

export function getPaletteThemeColors(palette) {
  const lightText = getPaletteContrastColor(palette.surface);
  const darkText = getPaletteContrastColor(palette.base);
  return {
    textLight: lightText,
    textDark: darkText,
    mutedLight: `color-mix(in srgb, ${lightText} 74%, ${palette.surface})`,
    mutedDark: `color-mix(in srgb, ${darkText} 74%, ${palette.base})`,
    surfaceLight: palette.surface,
    surfaceDark: palette.surface,
    borderLight: palette.accent,
    borderDark: palette.accent,
  };
}

export function getPaletteThemeVariables(palette) {
  const themeColors = getPaletteThemeColors(palette);
  return {
    "--portfolio-base": palette.base,
    "--portfolio-surface": palette.surface,
    "--portfolio-accent": palette.accent,
    "--portfolio-accent-light": palette.accent,
    "--portfolio-accent-dark": palette.accent,
    "--portfolio-on-accent": getPaletteContrastColor(palette.accent),
    "--portfolio-text-light": themeColors.textLight,
    "--portfolio-text-dark": themeColors.textDark,
    "--portfolio-muted-light": themeColors.mutedLight,
    "--portfolio-muted-dark": themeColors.mutedDark,
    "--portfolio-surface-light": `color-mix(in srgb, ${palette.base} 8%, ${palette.surface})`,
    "--portfolio-surface-dark": `color-mix(in srgb, ${palette.surface} 28%, ${palette.base})`,
    "--portfolio-border-light": `color-mix(in srgb, ${palette.accent} 68%, ${palette.surface})`,
    "--portfolio-border-dark": `color-mix(in srgb, ${palette.accent} 72%, ${palette.base})`,
    "--admin-accent": palette.accent,
  };
}
