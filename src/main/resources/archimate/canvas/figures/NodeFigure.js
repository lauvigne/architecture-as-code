// Adapté de archi-online (MIT), voir LICENSE.txt.
import { hSvg } from "../../../../archimate/svg-tree";
import { ELEMENT_TYPE_MAP } from "../../model/metamodel";
import { parseFont } from "../geometry";
import { ARCHI_ICONS, NodeIcon } from "./icons";
import { LegendFigure } from "./LegendFigure";
const DEFAULT_LINE = "#5c5c5c";
const ROUNDED_TYPES = /* @__PURE__ */ new Set([
  "Capability",
  "CourseOfAction",
  "ValueStream",
  "WorkPackage",
  "BusinessProcess",
  "BusinessFunction",
  "BusinessInteraction",
  "BusinessEvent",
  "BusinessService",
  "ApplicationFunction",
  "ApplicationInteraction",
  "ApplicationProcess",
  "ApplicationEvent",
  "ApplicationService",
  "TechnologyFunction",
  "TechnologyProcess",
  "TechnologyInteraction",
  "TechnologyEvent",
  "TechnologyService",
  "ImplementationEvent"
]);
const MOTIVATION_TYPES = /* @__PURE__ */ new Set([
  "Stakeholder",
  "Driver",
  "Assessment",
  "Goal",
  "Outcome",
  "Principle",
  "Requirement",
  "Constraint"
]);
const ALT_SHAPES = {
  BusinessObject: "banded",
  DataObject: "banded",
  Contract: "contract",
  Product: "product",
  Deliverable: "wavy",
  Representation: "wavy-lined",
  Artifact: "artifact",
  Node: "box3d",
  BusinessRole: "cylinder",
  Stakeholder: "cylinder",
  BusinessService: "capsule",
  ApplicationService: "capsule",
  TechnologyService: "capsule",
  BusinessEvent: "pennant",
  ApplicationEvent: "pennant",
  TechnologyEvent: "pennant",
  ImplementationEvent: "pennant",
  BusinessProcess: "arrow",
  ApplicationProcess: "arrow",
  TechnologyProcess: "arrow",
  BusinessFunction: "chevron-banner",
  ApplicationFunction: "chevron-banner",
  TechnologyFunction: "chevron-banner",
  BusinessInteraction: "lenses",
  ApplicationInteraction: "lenses",
  TechnologyInteraction: "lenses",
  BusinessCollaboration: "circles",
  ApplicationCollaboration: "circles",
  TechnologyCollaboration: "circles",
  BusinessInterface: "lollipop",
  ApplicationInterface: "lollipop",
  TechnologyInterface: "lollipop",
  Requirement: "parallelogram",
  Constraint: "parallelogram",
  Meaning: "cloud",
  Value: "ellipse",
  Location: "pin",
  Grouping: "grouping-tab",
  ApplicationComponent: "component"
};
function shapeFor(type, figureType) {
  if (type === "Junction") return "junction";
  if (figureType === 1) {
    const alt = ALT_SHAPES[type];
    if (alt) return alt;
  }
  if (type === "Grouping") return "grouping";
  if (MOTIVATION_TYPES.has(type)) return "octagon";
  if (ROUNDED_TYPES.has(type)) return "rounded";
  return "rect";
}
function shapePath(kind, w, h) {
  switch (kind) {
    case "octagon": {
      const c = 10;
      return /* @__PURE__ */ hSvg(
        "polygon",
        {
          points: `${c},0 ${w - c},0 ${w},${c} ${w},${h - c} ${w - c},${h} ${c},${h} 0,${h - c} 0,${c}`
        }
      );
    }
    case "wavy":
    case "wavy-lined":
      return /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M0,0 H${w} V${h - 8} Q ${w * 0.75},${h - 16} ${w / 2},${h - 8} T 0,${h - 8} Z`
        }
      );
    case "cloud":
      return /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M ${w * 0.2},${h * 0.85}
              A ${w * 0.18} ${h * 0.22} 0 0 1 ${w * 0.12},${h * 0.4}
              A ${w * 0.2} ${h * 0.25} 0 0 1 ${w * 0.45},${h * 0.2}
              A ${w * 0.22} ${h * 0.28} 0 0 1 ${w * 0.8},${h * 0.3}
              A ${w * 0.18} ${h * 0.22} 0 0 1 ${w * 0.85},${h * 0.75}
              A ${w * 0.16} ${h * 0.2} 0 0 1 ${w * 0.6},${h * 0.85} Z`
        }
      );
    case "ellipse":
      return /* @__PURE__ */ hSvg("ellipse", { cx: w / 2, cy: h / 2, rx: w / 2, ry: h / 2 });
    case "capsule":
      return /* @__PURE__ */ hSvg("rect", { width: w, height: h, rx: h / 2, ry: h / 2 });
    case "pennant":
      return /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M${h * 0.4},0 H${w - h / 2} A${h / 2} ${h / 2} 0 0 1 ${w - h / 2},${h} H${h * 0.4} A${h * 0.55} ${h * 0.55} 0 0 0 ${h * 0.4},0 Z`
        }
      );
    case "arrow": {
      const a = Math.min(h / 2, 30);
      return /* @__PURE__ */ hSvg("path", { d: `M0,${h * 0.15} H${w - a} V0 L${w},${h / 2} L${w - a},${h} V${h * 0.85} H0 Z` });
    }
    case "chevron-banner": {
      const inset = Math.min(w * 0.15, 25);
      return /* @__PURE__ */ hSvg("polygon", { points: `0,${h * 0.15} ${w / 2},0 ${w},${h * 0.15} ${w},${h} ${w / 2},${h - inset} 0,${h}` });
    }
    case "parallelogram": {
      const s = Math.min(w * 0.15, 25);
      return /* @__PURE__ */ hSvg("polygon", { points: `${s},0 ${w},0 ${w - s},${h} 0,${h}` });
    }
    case "box3d": {
      const f = 14;
      return /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("path", { d: `M0,${f} L${f},0 H${w} V${h - f} L${w - f},${h} H0 Z` }), /* @__PURE__ */ hSvg("path", { d: `M0,${f} H${w - f} V${h} M${w - f},${f} L${w},0`, fill: "none" }));
    }
    case "pin":
      return /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M${w / 2},${h} C${w * 0.28},${h * 0.55} ${w * 0.22},${h * 0.45} ${w * 0.22},${h * 0.3} A${w * 0.28} ${h * 0.28} 0 1 1 ${w * 0.78},${h * 0.3} C${w * 0.78},${h * 0.45} ${w * 0.72},${h * 0.55} ${w / 2},${h} Z`
        }
      );
    default:
      return null;
  }
}
function NodeFigure({
  node,
  element,
  refView,
  width: w,
  height: h,
  c4ViewType,
  imageUrl,
  displayLabel,
  model,
  legendPreferences
}) {
  const font = node.fontStyle ? { family: node.fontStyle.family, sizePx: node.fontStyle.sizePt * (4 / 3), bold: node.fontStyle.bold, italic: node.fontStyle.italic } : parseFont(node.font);
  const alpha = (node.alpha ?? 255) / 255;
  const lineAlpha = (node.lineAlpha ?? 255) / 255;
  const defaultFillForLine = node.nodeType === "element" ? ELEMENT_TYPE_MAP[element?.type ?? "BusinessActor"].fill : node.nodeType === "group" ? "#d2d7dd" : node.nodeType === "ref" ? "#dcebeb" : "#ffffff";
  const derivedStroke = darken(node.fillColor ?? defaultFillForLine);
  const stroke = node.lineStyle === 3 ? "none" : node.derivedLineColor ?? true ? derivedStroke : node.lineColor ?? DEFAULT_LINE;
  const strokeWidth = node.lineWidth ?? 1;
  const strokeDasharray = node.lineStyle === 1 ? "6 4" : node.lineStyle === 2 ? "2 3" : void 0;
  const fontColor = node.fontColor ?? "#000000";
  const outline = { stroke, strokeOpacity: lineAlpha, strokeWidth, strokeDasharray };
  const gradientId = `gradient-${node.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  const gradient = node.gradient ?? -1;
  const gradientVector = gradient === 0 ? { x1: "0%", y1: "0%", x2: "0%", y2: "115%" } : gradient === 1 ? { x1: "0%", y1: "0%", x2: "115%", y2: "0%" } : gradient === 2 ? { x1: "100%", y1: "0%", x2: "-15%", y2: "0%" } : { x1: "0%", y1: "100%", x2: "0%", y2: "-15%" };
  function gradientPaint(fill2) {
    return gradient >= 0 ? {
      fill: `url(#${gradientId})`,
      opacity: 1,
      definition: /* @__PURE__ */ hSvg("defs", null, /* @__PURE__ */ hSvg("linearGradient", { id: gradientId, ...gradientVector }, /* @__PURE__ */ hSvg("stop", { offset: "0%", stopColor: fill2, stopOpacity: alpha }), /* @__PURE__ */ hSvg("stop", { offset: "100%", stopColor: "#ffffff", stopOpacity: alpha })))
    } : { fill: fill2, opacity: alpha, definition: null };
  }
  const imageFigure = (() => {
    if (!imageUrl) return null;
    const position = node.imagePosition ?? (node.nodeType === "image" ? 9 : 2);
    if (position === 9) {
      return /* @__PURE__ */ hSvg("image", { href: imageUrl, x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none" });
    }
    const size = Math.max(1, Math.min(48, w, h));
    const column = position % 3;
    const row = Math.floor(position / 3);
    const x = column === 0 ? 0 : column === 1 ? (w - size) / 2 : w - size;
    const y = row === 0 ? 0 : row === 1 ? (h - size) / 2 : h - size;
    return /* @__PURE__ */ hSvg("image", { href: imageUrl, x, y, width: size, height: size, preserveAspectRatio: "xMidYMid meet" });
  })();
  const labelStyle = (align, vert) => ({
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center",
    justifyContent: vert === "top" ? "flex-start" : vert === "bottom" ? "flex-end" : "center",
    textAlign: align,
    fontFamily: font.family + ", sans-serif",
    fontSize: font.sizePx,
    fontWeight: font.bold ? 700 : 400,
    fontStyle: font.italic ? "italic" : "normal",
    color: fontColor,
    opacity: (node.fontAlpha ?? 255) / 255,
    overflow: "hidden",
    lineHeight: 1.25,
    wordBreak: "break-word",
    whiteSpace: "pre-wrap",
    pointerEvents: "none",
    boxSizing: "border-box",
    padding: "3px 4px"
  });
  const alignOf = (def2 = "center") => node.textAlignment === 1 ? "left" : node.textAlignment === 2 ? "center" : node.textAlignment === 4 ? "right" : def2;
  const vertOf = (def2 = "center") => node.textPosition === 0 ? "top" : node.textPosition === 1 ? "center" : node.textPosition === 2 ? "bottom" : def2;
  function label(text, opts) {
    if (!text) return null;
    const inset = opts?.inset ?? 0;
    const horizontalInset = opts?.horizontalInset ?? inset;
    const rightInset = opts?.rightInset ?? horizontalInset;
    const verticalInset = opts?.verticalInset ?? inset;
    return /* @__PURE__ */ hSvg(
      "foreignObject",
      {
        x: horizontalInset,
        y: verticalInset,
        width: Math.max(0, w - horizontalInset - rightInset),
        height: Math.max(0, h - verticalInset * 2)
      },
      /* @__PURE__ */ hSvg("div", { style: labelStyle(opts?.align ?? alignOf(), opts?.vert ?? vertOf()) }, text)
    );
  }
  function icon(type2) {
    if (!ARCHI_ICONS[type2] || w < 40) return null;
    return /* @__PURE__ */ hSvg("g", { color: node.iconColor ?? stroke }, /* @__PURE__ */ hSvg(NodeIcon, { type: type2, width: w }));
  }
  if (node.nodeType === "image") return /* @__PURE__ */ hSvg("g", null, imageFigure);
  if (node.nodeType === "note") {
    const fill2 = node.fillColor ?? "#ffffff";
    const paint2 = gradientPaint(fill2);
    if (node.legendOptions && model && legendPreferences) {
      return /* @__PURE__ */ hSvg("g", null, paint2.definition, /* @__PURE__ */ hSvg(
        "rect",
        {
          width: w,
          height: h,
          fill: paint2.fill,
          fillOpacity: paint2.opacity,
          ...outline
        }
      ), /* @__PURE__ */ hSvg(
        LegendFigure,
        {
          model,
          node,
          preferences: legendPreferences,
          font,
          color: fontColor
        }
      ));
    }
    const border = node.borderType ?? 0;
    return /* @__PURE__ */ hSvg("g", null, paint2.definition, border === 0 ? /* @__PURE__ */ hSvg(
      "path",
      {
        d: `M0,0 H${w} V${h - 12} L${w - 12},${h} H0 Z`,
        fill: paint2.fill,
        fillOpacity: paint2.opacity,
        ...outline
      }
    ) : /* @__PURE__ */ hSvg(
      "rect",
      {
        width: w,
        height: h,
        fill: paint2.fill,
        fillOpacity: paint2.opacity,
        ...outline,
        stroke: border === 2 ? "none" : stroke
      }
    ), imageFigure, label(displayLabel ?? node.content, { align: alignOf("left"), vert: vertOf("top") }));
  }
  if (node.nodeType === "group") {
    const fill2 = node.fillColor ?? "#d2d7dd";
    const paint2 = gradientPaint(fill2);
    const tabW = Math.min(w / 2, 120);
    const tabH = 18;
    if ((node.borderType ?? 0) === 1) {
      return /* @__PURE__ */ hSvg("g", null, paint2.definition, /* @__PURE__ */ hSvg("rect", { width: w, height: h, fill: paint2.fill, fillOpacity: paint2.opacity, ...outline }), imageFigure, label(displayLabel ?? node.name, { vert: vertOf("top") }));
    }
    return /* @__PURE__ */ hSvg("g", null, paint2.definition, /* @__PURE__ */ hSvg(
      "path",
      {
        d: `M0,${tabH} V${h} H${w} V${tabH} H${tabW} M0,${tabH} V0 H${tabW} V${tabH} H0 Z`,
        fill: paint2.fill,
        fillOpacity: paint2.opacity,
        ...outline
      }
    ), imageFigure, /* @__PURE__ */ hSvg("foreignObject", { x: 0, y: 0, width: tabW, height: tabH }, /* @__PURE__ */ hSvg(
      "div",
      {
        style: {
          ...labelStyle(alignOf("left"), "center"),
          padding: "0 5px",
          whiteSpace: "nowrap",
          display: "block",
          lineHeight: `${tabH - 2}px`,
          textOverflow: "ellipsis"
        }
      },
      displayLabel ?? node.name
    )));
  }
  if (node.nodeType === "ref") {
    const fill2 = node.fillColor ?? "#dcebeb";
    const paint2 = gradientPaint(fill2);
    return /* @__PURE__ */ hSvg("g", null, paint2.definition, /* @__PURE__ */ hSvg("rect", { width: w, height: h, fill: paint2.fill, fillOpacity: paint2.opacity, ...outline }), imageFigure, /* @__PURE__ */ hSvg("g", { transform: `translate(${w - 20}, 3)`, color: stroke, style: { pointerEvents: "none" } }, /* @__PURE__ */ hSvg("g", { fill: "none", stroke: "currentColor", strokeWidth: "1.1" }, /* @__PURE__ */ hSvg("rect", { x: "3", y: "3", width: "4.5", height: "3.5" }), /* @__PURE__ */ hSvg("rect", { x: "8.5", y: "9", width: "4.5", height: "3.5" }), /* @__PURE__ */ hSvg("path", { d: "M5.2 6.5 V10.7 H8.5" }))), label(displayLabel ?? refView?.name ?? ""));
  }
  const type = element?.type ?? "BusinessActor";
  const def = ELEMENT_TYPE_MAP[type];
  const figureType = node.nodeType === "element" ? node.figureType ?? 0 : 0;
  const kind = shapeFor(type, figureType);
  const fill = node.fillColor ?? def.fill;
  const paint = gradientPaint(fill);
  const common = {
    fill: paint.fill,
    fillOpacity: paint.opacity,
    ...outline
  };
  if (kind === "junction") {
    const r = Math.min(w, h) / 2;
    const or = element?.junctionType === "or";
    return /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg(
      "circle",
      {
        cx: w / 2,
        cy: h / 2,
        r,
        fill: or ? "#ffffff" : node.fillColor ?? "#000000",
        stroke: or ? node.fillColor ?? "#000000" : "none",
        strokeWidth: 1.5
      }
    ));
  }
  const line = { fill: "none", stroke, strokeOpacity: lineAlpha };
  let body;
  switch (kind) {
    case "rounded":
      body = /* @__PURE__ */ hSvg("rect", { width: w, height: h, rx: 10, ry: 10, ...common });
      break;
    case "banded":
    case "contract":
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("rect", { width: w, height: h, ...common }), /* @__PURE__ */ hSvg("line", { x1: 0, y1: 16, x2: w, y2: 16, ...line }), kind === "contract" && /* @__PURE__ */ hSvg("line", { x1: 0, y1: h - 12, x2: w, y2: h - 12, ...line }));
      break;
    case "product":
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("rect", { width: w, height: h, ...common }), /* @__PURE__ */ hSvg("path", { d: `M0,14 H${w / 2} V0`, ...line }));
      break;
    case "artifact": {
      const d = 14;
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("path", { d: `M0,0 H${w - d} L${w},${d} V${h} H0 Z`, ...common }), /* @__PURE__ */ hSvg("path", { d: `M${w - d},0 V${d} H${w}`, ...line }));
      break;
    }
    case "grouping":
      body = /* @__PURE__ */ hSvg("rect", { width: w, height: h, ...common, strokeDasharray: "6 3" });
      break;
    case "grouping-tab":
      body = /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M0,18 V0 H${Math.min(w / 2, 120)} V18 M0,18 V${h} H${w} V18`,
          ...common,
          strokeDasharray: "6 3"
        }
      );
      break;
    case "cylinder": {
      const rx = Math.min(h / 3, 20);
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M${rx},0 H${w - rx} A${rx} ${h / 2} 0 0 1 ${w - rx},${h} H${rx} A${rx} ${h / 2} 0 0 1 ${rx},0 Z`,
          ...common
        }
      ), /* @__PURE__ */ hSvg("path", { d: `M${w - rx},0 A${rx} ${h / 2} 0 0 0 ${w - rx},${h}`, ...line }));
      break;
    }
    case "lenses": {
      const lw = w / 2 - 2;
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("path", { d: `M${w / 2 - 2},0 A${lw} ${h / 2} 0 0 0 ${w / 2 - 2},${h} Z`, ...common }), /* @__PURE__ */ hSvg("path", { d: `M${w / 2 + 2},${h} A${lw} ${h / 2} 0 0 0 ${w / 2 + 2},0 Z`, ...common }));
      break;
    }
    case "circles": {
      const r = Math.min(w / 3.2, h / 2.2);
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("ellipse", { cx: w / 2 - r / 2, cy: h / 2, rx: r, ry: r, ...common }), /* @__PURE__ */ hSvg("ellipse", { cx: w / 2 + r / 2, cy: h / 2, rx: r, ry: r, ...common }));
      break;
    }
    case "lollipop": {
      const r = Math.min(w / 4, h / 3);
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("line", { x1: 0, y1: h / 2, x2: w - 2 * r, y2: h / 2, ...line }), /* @__PURE__ */ hSvg("ellipse", { cx: w - r, cy: h / 2, rx: r, ry: r, ...common }));
      break;
    }
    case "component": {
      const tabW = Math.min(24, w / 3);
      const bodyX = tabW / 2;
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg(
        "rect",
        {
          "data-figure-part": "component-body",
          x: bodyX,
          y: 0,
          width: w - bodyX,
          height: h,
          ...common
        }
      ), /* @__PURE__ */ hSvg("rect", { x: 0, y: 8, width: tabW, height: 6, ...common }), /* @__PURE__ */ hSvg("rect", { x: 0, y: 20, width: tabW, height: 6, ...common }));
      break;
    }
    case "octagon":
    case "wavy":
    case "wavy-lined":
    case "cloud":
    case "ellipse":
    case "capsule":
    case "pennant":
    case "arrow":
    case "chevron-banner":
    case "parallelogram":
    case "box3d":
    case "pin":
      body = /* @__PURE__ */ hSvg("g", { ...common }, shapePath(kind, w, h), kind === "wavy-lined" && /* @__PURE__ */ hSvg("line", { x1: 0, y1: 14, x2: w, y2: 14, ...line }));
      break;
    default:
      body = /* @__PURE__ */ hSvg("rect", { width: w, height: h, ...common });
  }
  const notationAllowsIcon = figureType !== 1 || !ALT_SHAPES[type];
  const showIcon = notationAllowsIcon && node.iconVisible !== 2 && (node.iconVisible === 1 || !imageUrl);
  const figureIcon = showIcon && icon(type);
  const iconBounds = ARCHI_ICONS[type];
  const align = alignOf();
  const vert = vertOf();
  // Réserver la place de l’icône dans la zone occupée par un libellé en haut.
  const iconInset = figureIcon && vert === "top"
    ? Math.max(0, Math.ceil(iconBounds.right - iconBounds.box[0] - 2))
    : 0;
  return /* @__PURE__ */ hSvg("g", null, paint.definition, body, imageFigure, figureIcon, label(displayLabel ?? element?.name ?? "", {
    horizontalInset: align === "center" ? iconInset : 0,
    rightInset: iconInset
  }));
}
function darken(color) {
  const match = /^#([0-9a-f]{6})$/i.exec(color);
  if (!match) return DEFAULT_LINE;
  const value = Number.parseInt(match[1], 16);
  const channel = (shift) => Math.max(0, Math.floor((value >> shift & 255) * 0.7));
  return `#${[channel(16), channel(8), channel(0)].map((part) => part.toString(16).padStart(2, "0")).join("")}`;
}
export {
  NodeFigure
};
