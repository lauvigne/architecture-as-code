// Adapté de archi-online (MIT), voir LICENSE.txt. Généré par docs/migration/generate.js.
function parseFontStyle(value) {
  if (!value) return void 0;
  const parts = value.split("|");
  if (parts.length < 4) return void 0;
  const style = Number.parseInt(parts[3], 10) || 0;
  return {
    family: parts[1] || "Segoe UI",
    sizePt: Number.parseFloat(parts[2]) || 9,
    bold: (style & 1) !== 0,
    italic: (style & 2) !== 0
  };
}
function serializeFontStyle(style) {
  if (!style) return void 0;
  const flags = (style.bold ? 1 : 0) | (style.italic ? 2 : 0);
  return `1|${style.family}|${style.sizePt}|${flags}|`;
}
export {
  parseFontStyle,
  serializeFontStyle
};
