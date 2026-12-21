// Adapté de archi-online (MIT), voir LICENSE.txt. Généré par docs/migration/generate.js.
import { hSvg } from "../../../../archimate/svg-tree";
const assetDataUrl = (asset) => asset.url;
import {
  deriveLegendEntries,
  layoutLegendEntries
} from "../../model/legend";
import { isElementType } from "../../model/metamodel";
import { LegendElementGlyph, LegendRelationshipGlyph } from "./LegendGlyph";
function LegendFigure({ model, node, preferences, font, color }) {
  const rowHeight = Math.max(22, font.sizePx * 1.2);
  const layout = layoutLegendEntries(
    deriveLegendEntries(model, node.id, preferences),
    node.legendOptions,
    (label) => label.length * font.sizePx * 0.56,
    rowHeight
  );
  const textStyle = {
    pointerEvents: "none",
    userSelect: "none"
  };
  return /* @__PURE__ */ hSvg("g", { "data-native-legend": "true", "aria-label": "Live legend" }, layout.entries.map((entry) => {
    const iconY = entry.y + (rowHeight - 16) / 2;
    const profileAsset = entry.iconPath ? model.assets[entry.iconPath] : void 0;
    return /* @__PURE__ */ hSvg(
      "g",
      {
        key: entry.key,
        "data-legend-entry": entry.type,
        "data-profile-id": entry.profileId
      },
      profileAsset ? /* @__PURE__ */ hSvg(
        "image",
        {
          "data-profile-icon": "true",
          href: assetDataUrl(profileAsset),
          x: entry.x + 4,
          y: iconY,
          width: 16,
          height: 16,
          preserveAspectRatio: "xMidYMid meet"
        }
      ) : isElementType(entry.type) ? /* @__PURE__ */ hSvg("g", { transform: `translate(${entry.x + 3},${iconY - 1})` }, /* @__PURE__ */ hSvg(
        LegendElementGlyph,
        {
          type: entry.type,
          backgroundColor: entry.color
        }
      )) : /* @__PURE__ */ hSvg("g", { transform: `translate(${entry.x + 3},${iconY - 1})` }, /* @__PURE__ */ hSvg(LegendRelationshipGlyph, { type: entry.type })),
      /* @__PURE__ */ hSvg(
        "text",
        {
          x: entry.x + 26,
          y: entry.y + Math.max(0, (22 - font.sizePx * 1.2) / 2) + font.sizePx,
          fill: color,
          fontFamily: `${font.family}, sans-serif`,
          fontSize: font.sizePx,
          fontWeight: font.bold ? 700 : 400,
          fontStyle: font.italic ? "italic" : "normal",
          opacity: (node.fontAlpha ?? 255) / 255,
          style: textStyle
        },
        entry.label
      )
    );
  }));
}
export {
  LegendFigure
};
