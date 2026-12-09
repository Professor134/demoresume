export function getElementTextStyle(style = {}) {
  const layout = style.layout ?? {};
  const hasLayout = ["x", "y", "width", "height"].some((key) => layout[key] !== undefined);
  const opacity = Number.isFinite(Number(style.opacity)) ? Number(style.opacity) / 100 : undefined;
  return {
    opacity,
    position: hasLayout ? "relative" : undefined,
    left: layout.x !== undefined ? `${layout.x}%` : undefined,
    top: layout.y !== undefined ? `${layout.y}%` : undefined,
    width: layout.width !== undefined ? `${layout.width}%` : undefined,
    minHeight: layout.height !== undefined ? `${layout.height}px` : undefined,
  };
}

export function getElementTextClass() {
  return "";
}
