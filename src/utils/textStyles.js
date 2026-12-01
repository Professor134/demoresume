export function getElementTextStyle(style = {}) {
  const layout = style.layout ?? {};
  const hasLayout = ["x", "y", "width", "height"].some((key) => layout[key] !== undefined);
  const opacity = Number.isFinite(Number(style.opacity)) ? Number(style.opacity) / 100 : undefined;
  const borderWidth = Number(style.borderWidth) || 0;
  const result = { ...style };

  delete result.layout;
  delete result.opacity;
  delete result.borderWidth;
  delete result.borderColor;

  return {
    ...result,
    opacity,
    border: borderWidth > 0 && style.borderColor ? `${borderWidth}px solid ${style.borderColor}` : undefined,
    position: hasLayout ? "relative" : undefined,
    left: layout.x !== undefined ? `${layout.x}%` : undefined,
    top: layout.y !== undefined ? `${layout.y}%` : undefined,
    width: layout.width !== undefined ? `${layout.width}%` : undefined,
    minHeight: layout.height !== undefined ? `${layout.height}px` : undefined,
    "--component-text-color": style.color || undefined,
  };
}

export function getElementTextClass(style = {}) {
  return style.color ? "custom-text-color" : "";
}
