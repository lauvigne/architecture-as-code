// Adapté de archi-online (MIT), voir LICENSE.txt. Généré par docs/migration/generate.js.
import { hSvg } from "../../../archimate/svg-tree";
import { PLAIN_CONNECTION_TYPE } from "../model/types";
function deg(rad) {
  return rad * 180 / Math.PI;
}
function Triangle({ p, angle, color, hollow, size = 10 }) {
  return /* @__PURE__ */ hSvg(
    "path",
    {
      d: `M0,0 L${-size},${size * 0.45} L${-size},${-size * 0.45} Z`,
      transform: `translate(${p.x},${p.y}) rotate(${deg(angle)})`,
      fill: hollow ? "#ffffff" : color,
      stroke: color,
      strokeWidth: 1.2
    }
  );
}
function OpenArrow({ p, angle, color, size = 9 }) {
  return /* @__PURE__ */ hSvg(
    "path",
    {
      d: `M${-size},${size * 0.5} L0,0 L${-size},${-size * 0.5}`,
      transform: `translate(${p.x},${p.y}) rotate(${deg(angle)})`,
      fill: "none",
      stroke: color,
      strokeWidth: 1.2
    }
  );
}
function Diamond({ p, angle, color, hollow }) {
  const l = 14;
  const hw = 4.5;
  return /* @__PURE__ */ hSvg(
    "path",
    {
      d: `M0,0 L${l / 2},${hw} L${l},0 L${l / 2},${-hw} Z`,
      transform: `translate(${p.x},${p.y}) rotate(${deg(angle)})`,
      fill: hollow ? "#ffffff" : color,
      stroke: color,
      strokeWidth: 1.2
    }
  );
}
function endAngles(points) {
  const n = points.length;
  const startAngle = Math.atan2(points[1].y - points[0].y, points[1].x - points[0].x);
  const endAngle = Math.atan2(points[n - 1].y - points[n - 2].y, points[n - 1].x - points[n - 2].x);
  return { start: points[0], end: points[n - 1], startAngle, endAngle };
}
function styleFor(rel) {
  const type = rel?.type;
  switch (type) {
    case "CompositionRelationship":
      return {
        decorations: (pts, c) => {
          const { start, startAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Diamond, { p: start, angle: startAngle, color: c });
        }
      };
    case "AggregationRelationship":
      return {
        decorations: (pts, c) => {
          const { start, startAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Diamond, { p: start, angle: startAngle, color: c, hollow: true });
        }
      };
    case "AssignmentRelationship":
      return {
        decorations: (pts, c) => {
          const { start, end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("circle", { cx: start.x, cy: start.y, r: 3, fill: c }), /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, size: 9 }));
        }
      };
    case "RealizationRelationship":
      return {
        dash: "2 3",
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, hollow: true });
        }
      };
    case "SpecializationRelationship":
      return {
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, hollow: true });
        }
      };
    case "ServingRelationship":
      return {
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(OpenArrow, { p: end, angle: endAngle, color: c });
        }
      };
    case "AccessRelationship": {
      const accessType = rel?.accessType ?? 0;
      return {
        dash: "2 3",
        decorations: (pts, c) => {
          const { start, end, startAngle, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg("g", null, (accessType === 0 || accessType === 3) && /* @__PURE__ */ hSvg(OpenArrow, { p: end, angle: endAngle, color: c, size: 7 }), (accessType === 1 || accessType === 3) && /* @__PURE__ */ hSvg(OpenArrow, { p: start, angle: startAngle + Math.PI, color: c, size: 7 }));
        }
      };
    }
    case "InfluenceRelationship":
      return {
        dash: "6 4",
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(OpenArrow, { p: end, angle: endAngle, color: c });
        }
      };
    case "TriggeringRelationship":
      return {
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, size: 9 });
        }
      };
    case "FlowRelationship":
      return {
        dash: "6 4",
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, size: 9 });
        }
      };
    case "AssociationRelationship":
      return {
        decorations: (pts, c) => {
          if (!rel?.directed) return null;
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(
            "path",
            {
              d: `M-9,-4.5 L0,0`,
              transform: `translate(${end.x},${end.y}) rotate(${deg(endAngle)})`,
              fill: "none",
              stroke: c,
              strokeWidth: 1.2
            }
          );
        }
      };
    default:
      return { decorations: () => null };
  }
}
function plainStyleFor(connectionType) {
  const dash = (connectionType & PLAIN_CONNECTION_TYPE.DASHED) !== 0 ? "4" : (connectionType & PLAIN_CONNECTION_TYPE.DOTTED) !== 0 ? "1 4" : void 0;
  return {
    dash,
    decorations: (points, color) => {
      const { start, end, startAngle, endAngle } = endAngles(points);
      let source = null;
      let target = null;
      if ((connectionType & PLAIN_CONNECTION_TYPE.SOURCE_FILLED) !== 0) {
        source = /* @__PURE__ */ hSvg(Triangle, { p: start, angle: startAngle + Math.PI, color });
      } else if ((connectionType & PLAIN_CONNECTION_TYPE.SOURCE_OPEN) !== 0) {
        source = /* @__PURE__ */ hSvg(OpenArrow, { p: start, angle: startAngle + Math.PI, color });
      } else if ((connectionType & PLAIN_CONNECTION_TYPE.SOURCE_HOLLOW) !== 0) {
        source = /* @__PURE__ */ hSvg(Triangle, { p: start, angle: startAngle + Math.PI, color, hollow: true });
      }
      if ((connectionType & PLAIN_CONNECTION_TYPE.TARGET_FILLED) !== 0) {
        target = /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color });
      } else if ((connectionType & PLAIN_CONNECTION_TYPE.TARGET_OPEN) !== 0) {
        target = /* @__PURE__ */ hSvg(OpenArrow, { p: end, angle: endAngle, color });
      } else if ((connectionType & PLAIN_CONNECTION_TYPE.TARGET_HOLLOW) !== 0) {
        target = /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color, hollow: true });
      }
      const sourceMarker = source ? (connectionType & PLAIN_CONNECTION_TYPE.SOURCE_FILLED) !== 0 ? "source-filled" : (connectionType & PLAIN_CONNECTION_TYPE.SOURCE_OPEN) !== 0 ? "source-open" : "source-hollow" : void 0;
      const targetMarker = target ? (connectionType & PLAIN_CONNECTION_TYPE.TARGET_FILLED) !== 0 ? "target-filled" : (connectionType & PLAIN_CONNECTION_TYPE.TARGET_OPEN) !== 0 ? "target-open" : "target-hollow" : void 0;
      return /* @__PURE__ */ hSvg("g", null, source && /* @__PURE__ */ hSvg("g", { "data-plain-arrow": sourceMarker }, source), target && /* @__PURE__ */ hSvg("g", { "data-plain-arrow": targetMarker }, target));
    }
  };
}
function appearanceDash(lineStyle, nativeDash) {
  if (lineStyle === 0) return void 0;
  if (lineStyle === 1) return "6 4";
  if (lineStyle === 2) return "2 3";
  return nativeDash;
}
export {
  appearanceDash,
  plainStyleFor,
  styleFor
};
