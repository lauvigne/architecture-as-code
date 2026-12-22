// Adapté de archi-online (MIT), voir LICENSE.txt.
import { parseFontStyle, serializeFontStyle } from "../../font-style";
const ARCHIMATE_NS = "http://www.archimatetool.com/archimate";
function typeOf(el) {
  const t = el.getAttribute("xsi:type") ?? "";
  return t.replace(/^archimate:/, "");
}
function parseProperties(el) {
  const props = [];
  for (const child of el.children) {
    if (child.localName === "property") {
      props.push({
        key: child.getAttribute("key") ?? "",
        value: child.getAttribute("value") ?? childText(child, "value")
      });
    }
  }
  return props;
}
function parseDocumentation(el) {
  for (const child of el.children) {
    if (child.localName === "documentation") return child.textContent ?? "";
  }
  return "";
}
function childText(el, name) {
  for (const child of el.children) {
    if (child.localName === name) return child.textContent ?? "";
  }
  return "";
}
function parseBounds(el, defaults) {
  let bounds = { x: 0, y: 0, width: defaults.width, height: defaults.height };
  for (const child of el.children) {
    if (child.localName === "bounds") {
      const num = (n, d) => {
        const v = child.getAttribute(n);
        return v === null ? d : parseInt(v, 10);
      };
      bounds = {
        x: num("x", 0),
        y: num("y", 0),
        width: num("width", -1),
        height: num("height", -1)
      };
    }
  }
  if (bounds.width <= 0) bounds.width = defaults.width;
  if (bounds.height <= 0) bounds.height = defaults.height;
  return bounds;
}
function intAttr(el, name) {
  const v = el.getAttribute(name);
  return v === null ? void 0 : parseInt(v, 10);
}
function strAttr(el, name) {
  return el.getAttribute(name) ?? void 0;
}
function parseNodeStyle(el, node) {
  node.fillColor = strAttr(el, "fillColor");
  node.lineColor = strAttr(el, "lineColor");
  node.fontColor = strAttr(el, "fontColor");
  node.font = strAttr(el, "font");
  node.fontStyle = parseFontStyle(node.font);
  node.alpha = intAttr(el, "alpha");
  node.lineAlpha = intFeature(el, "lineAlpha") ?? intAttr(el, "lineAlpha");
  node.textAlignment = intAttr(el, "textAlignment");
  // Archi omet la position haute par défaut des occurrences de concepts.
  node.textPosition = intAttr(el, "textPosition") ?? (node.nodeType === "element" ? 0 : void 0);
  node.lineWidth = intAttr(el, "lineWidth");
  node.labelExpression = feature(el, "labelExpression");
  node.gradient = intFeature(el, "gradient");
  node.lineStyle = intFeature(el, "lineStyle");
  node.iconVisible = intFeature(el, "iconVisible");
  node.iconColor = feature(el, "iconColor");
  node.fontAlpha = intFeature(el, "fontAlpha");
  const derive = feature(el, "deriveElementLineColor");
  node.derivedLineColor = derive === void 0 ? void 0 : derive === "true";
  node.imageSource = intFeature(el, "imageSource") ?? intAttr(el, "imageSource");
}
function feature(el, name) {
  for (const child of el.children) {
    if (child.localName === "feature" && child.getAttribute("name") === name) {
      return child.getAttribute("value") ?? "";
    }
  }
  return void 0;
}
function intFeature(el, name) {
  const value = feature(el, name);
  return value === void 0 ? void 0 : Number.parseInt(value, 10);
}
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/\r/g, "&#xD;").replace(/\n/g, "&#xA;").replace(/\t/g, "&#x9;");
}
function escText(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#xD;");
}
function tag(indent, name, attrs, children = []) {
  let s = indent + "<" + name;
  for (const [an, av] of attrs) {
    if (av !== void 0 && av !== "") s += ` ${an}="${esc(String(av))}"`;
  }
  if (children.length === 0) return s + "/>\n";
  s += ">\n" + children.join("") + indent + `</${name}>
`;
  return s;
}
function textTag(indent, name, text) {
  return `${indent}<${name}>${escText(text)}</${name}>
`;
}
function propertyTags(indent, properties) {
  return properties.map(
    (p) => tag(indent, "property", [
      ["key", p.key],
      ["value", p.value]
    ])
  );
}
function featureTags(indent, entries) {
  return Object.entries(entries).filter(([, value]) => value !== void 0).map(([name, value]) => tag(indent, "feature", [["name", name], ["value", String(value)]]));
}
function docTag(indent, documentation) {
  return documentation !== "" ? [textTag(indent, "documentation", documentation)] : [];
}
export {
  ARCHIMATE_NS,
  childText,
  docTag,
  esc,
  escText,
  feature,
  featureTags,
  intAttr,
  intFeature,
  parseBounds,
  parseDocumentation,
  parseNodeStyle,
  parseProperties,
  propertyTags,
  serializeFontStyle,
  strAttr,
  tag,
  textTag,
  typeOf
};
