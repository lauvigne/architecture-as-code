// Adapté de archi-online (MIT), voir LICENSE.txt. Généré par docs/migration/generate.js.
import { hSvg } from "../../../../archimate/svg-tree";
function arc(x, y, w, h, start, extent) {
  const rx = w / 2;
  const ry = h / 2;
  const cx = x + rx;
  const cy = y + ry;
  const px = (a) => +(cx + rx * Math.cos(a * Math.PI / 180)).toFixed(2);
  const py = (a) => +(cy - ry * Math.sin(a * Math.PI / 180)).toFixed(2);
  const sweep = extent > 0 ? 0 : 1;
  if (Math.abs(extent) >= 360) {
    const mid = start + 180;
    return `M${px(start)} ${py(start)} A${rx} ${ry} 0 1 ${sweep} ${px(mid)} ${py(mid)} A${rx} ${ry} 0 1 ${sweep} ${px(start)} ${py(start)}`;
  }
  const large = Math.abs(extent) > 180 ? 1 : 0;
  const end = start + extent;
  return `M${px(start)} ${py(start)} A${rx} ${ry} 0 ${large} ${sweep} ${px(end)} ${py(end)}`;
}
function cogPoints(cx, cy, segments, r2, r3) {
  const pts = [];
  const halfSeg = Math.PI / (2 * segments);
  const delta = halfSeg / 4;
  for (let i = 0; i < segments; i++) {
    const base = 2 * Math.PI * i / segments;
    for (const [r, a] of [
      [r2, base - halfSeg],
      [r3, base - halfSeg + delta],
      [r3, base + halfSeg - delta],
      [r2, base + halfSeg]
    ]) {
      pts.push(`${Math.round(cx + r * Math.cos(a))},${Math.round(cy - r * Math.sin(a))}`);
    }
  }
  return pts.join(" ");
}
const deliverablePath = (() => {
  const w = 14;
  const curveHeight = 1.5;
  const curveY = 10 - curveHeight;
  return `M0 0 L0 ${curveY - 1} Q${w / 4} ${10 + curveHeight} ${w / 2 + 1} ${curveY} Q${w - w / 4} ${curveY - curveHeight - 1} ${w} ${curveY} L${w} 0 L-0.5 0`;
})();
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1 };
const processIcon = {
  right: 18,
  top: 11,
  box: [0, -3, 14, 10],
  glyph: /* @__PURE__ */ hSvg("polygon", { ...S, points: "0,0 8,0 8,-3 14,2 8,7 8,4 0,4" })
};
const functionIcon = {
  right: 17,
  top: 19,
  box: [0, -14, 12, 14],
  glyph: /* @__PURE__ */ hSvg("polygon", { ...S, points: "0,0 0,-9 6,-14 12,-9 12,0 6,-6" })
};
const serviceIcon = {
  right: 21,
  top: 7,
  box: [0, 0, 16, 9],
  glyph: /* @__PURE__ */ hSvg("rect", { ...S, x: "0", y: "0", width: "16", height: "9", rx: "4", ry: "4" })
};
const eventIcon = {
  right: 20,
  top: 7,
  box: [-4, 0, 20, 9],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: arc(-4, 0, 8, 9, 270, 180) }), /* @__PURE__ */ hSvg("path", { d: `${arc(8, 0, 8, 9, 270, 180)} M0 0 L12 0 M0 9 L12 9` }))
};
const interactionIcon = {
  right: 12,
  top: 6,
  box: [-5, -0.5, 13, 13],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: `${arc(-5, 0, 10, 12, 90, 180)} L0 -0.5` }), /* @__PURE__ */ hSvg("path", { d: `${arc(-2, 0, 10, 12, -90, 180)} L3 12.5` }))
};
const collaborationIcon = {
  right: 18,
  top: 7,
  box: [0, 0, 14, 10],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "9", cy: "5", rx: "5", ry: "5" }), /* @__PURE__ */ hSvg("ellipse", { cx: "5", cy: "5", rx: "5", ry: "5" }))
};
const interfaceIcon = {
  right: 14,
  top: 8,
  box: [-7, 0, 17, 10],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "5", cy: "5", rx: "5", ry: "5" }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "5", x2: "-7", y2: "5" }))
};
const objectIcon = {
  right: 18,
  top: 6,
  box: [0, 0, 13, 10],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "13", height: "10" }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "3", x2: "13", y2: "3" }))
};
const deliverableIcon = {
  right: 18,
  top: 6,
  box: [0, 0, 14, 11.5],
  glyph: /* @__PURE__ */ hSvg("path", { ...S, d: deliverablePath })
};
const goalCircles = /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 13, 13, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(2.5, 2.5, 8, 8, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(5, 5, 3, 3, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(6, 6, 1, 1, 0, 360) }));
const ARCHI_ICONS = {
  // ---- strategy
  Resource: {
    right: 20,
    top: 7,
    box: [0, 0, 17, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "15", height: "10", rx: "1.5", ry: "1.5" }), /* @__PURE__ */ hSvg("rect", { x: "15", y: "3", width: "2", height: "4", rx: "0.5", ry: "0.5" }), /* @__PURE__ */ hSvg("path", { d: "M3 2 L3 8 M6 2 L6 8 M9 2 L9 8" }))
  },
  Capability: {
    right: 17,
    top: 5,
    box: [0, 0, 12, 12],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "8", y: "0", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "4", y: "4", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "8", y: "4", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "0", y: "8", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "4", y: "8", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "8", y: "8", width: "4", height: "4" }))
  },
  CourseOfAction: {
    right: 17,
    top: 3,
    box: [-7.5, 0, 20.5, 22],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: "M-5.4 9 L0.6 10 L-2.4 15.2 Z", fill: "currentColor", stroke: "none" }), /* @__PURE__ */ hSvg("path", { d: arc(-7.5, 12, 10, 10, 90, 80), strokeWidth: 2 }), /* @__PURE__ */ hSvg("g", { strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 13, 13, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(2.5, 2.5, 8, 8, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(5, 5, 3, 3, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(6, 6, 1, 1, 0, 360) })))
  },
  ValueStream: {
    right: 19,
    top: 7,
    box: [0, 0, 15, 10],
    glyph: /* @__PURE__ */ hSvg("polygon", { ...S, points: "0,0 10,0 15,5 10,10 0,10 5,5" })
  },
  // ---- business
  BusinessActor: {
    right: 11,
    top: 4,
    box: [-1, 0, 8, 17],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "3", cy: "3", rx: "3", ry: "3" }), /* @__PURE__ */ hSvg("path", { d: "M3 6 L3 12 M3 12 L-1 17 M3 12 L7 17 M-1 9 L7 9" }))
  },
  BusinessRole: {
    right: 18,
    top: 7,
    box: [0, 0, 15, 8],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: `${arc(0, 0, 5, 8, 90, 180)} L12 8 M2 0 L12 0` }), /* @__PURE__ */ hSvg("ellipse", { cx: "12.5", cy: "4", rx: "2.5", ry: "4" }))
  },
  BusinessCollaboration: collaborationIcon,
  BusinessInterface: interfaceIcon,
  BusinessProcess: processIcon,
  BusinessFunction: functionIcon,
  BusinessInteraction: interactionIcon,
  BusinessEvent: eventIcon,
  BusinessService: serviceIcon,
  BusinessObject: objectIcon,
  Contract: {
    right: 18,
    top: 6,
    box: [0, 0, 13, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "13", height: "10" }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "3", x2: "13", y2: "3" }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "7", x2: "13", y2: "7" }))
  },
  Representation: {
    right: 18,
    top: 6,
    box: [0, 0, 14, 11.5],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: deliverablePath }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "3", x2: "14", y2: "3" }))
  },
  Product: {
    right: 18,
    top: 6,
    box: [0, 0, 13, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "13", height: "10" }), /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "6", height: "3" }))
  },
  // ---- application
  ApplicationComponent: {
    right: 15,
    top: 19,
    box: [-3, -13, 13, 13],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: "M0 0 L0 -4 M0 -6 L0 -8 M0 -11 L0 -13 L10 -13 L10 0 L-0.5 0" }), /* @__PURE__ */ hSvg("rect", { x: "-3", y: "-11", width: "6", height: "2.5" }), /* @__PURE__ */ hSvg("rect", { x: "-3", y: "-6", width: "6", height: "2.5" }))
  },
  ApplicationCollaboration: collaborationIcon,
  ApplicationInterface: interfaceIcon,
  ApplicationFunction: functionIcon,
  ApplicationInteraction: interactionIcon,
  ApplicationProcess: processIcon,
  ApplicationEvent: eventIcon,
  ApplicationService: serviceIcon,
  DataObject: objectIcon,
  // ---- technology
  Node: {
    right: 18,
    top: 8,
    box: [-0.2, -3, 14.2, 14.2],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "11", height: "11" }), /* @__PURE__ */ hSvg("path", { d: "M-0.2 0 L3.2 -3 L14 -3 L14 8 L11 11.2 M11 0 L14 -3" }))
  },
  Device: {
    right: 16,
    top: 5,
    box: [-1, 0, 13, 12],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "11", height: "8", rx: "1.5", ry: "1.5" }), /* @__PURE__ */ hSvg("polygon", { points: "-1,12 2,8 9,8 12,12" }))
  },
  SystemSoftware: {
    right: 17,
    top: 8,
    box: [0, -2, 13, 13],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 11, 11, 90, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(2, -2, 11, 11, -60, 210) }))
  },
  TechnologyCollaboration: collaborationIcon,
  TechnologyInterface: interfaceIcon,
  Path: {
    right: 20,
    top: 12,
    box: [-1, -5, 17, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 1.5 }, /* @__PURE__ */ hSvg("path", { d: "M2.5 0 L4.5 0 M6.5 0 L8.5 0 M10.5 0 L12.5 0" }), /* @__PURE__ */ hSvg("path", { d: "M4 -5 L-1 0 L4 5 M11 -5 L16 0 L11 5" }))
  },
  CommunicationNetwork: {
    right: 19,
    top: 14,
    box: [0, -8, 15, 13],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 5, 5, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(2, -8, 5, 5, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(10, -8, 5, 5, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(8, 0, 5, 5, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: "M3 0 L4 -3 M11 0 L12 -3 M5 2.5 L8 2.5 M7 -5.5 L10 -5.5" }))
  },
  TechnologyFunction: functionIcon,
  TechnologyProcess: processIcon,
  TechnologyInteraction: interactionIcon,
  TechnologyEvent: eventIcon,
  TechnologyService: serviceIcon,
  Artifact: {
    right: 16,
    top: 6,
    box: [0, -0.5, 12, 15.5],
    glyph: /* @__PURE__ */ hSvg("path", { ...S, d: "M0 0 L7 0 L12 5 L12 15 L0 15 L0 -0.5 M7 0 L7 5 L12 5" })
  },
  // ---- physical
  Equipment: {
    right: 19,
    top: 17,
    box: [-3, -13, 18, 24],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("polygon", { points: cogPoints(5, 3, 8, 6, 8) }), /* @__PURE__ */ hSvg("path", { d: arc(5 - 3, 3 - 3, 6, 6, 0, 360) }), /* @__PURE__ */ hSvg("polygon", { points: cogPoints(10, -8, 6, 4, 5) }), /* @__PURE__ */ hSvg("path", { d: arc(10 - 2, -8 - 2, 4, 4, 0, 360) }))
  },
  Facility: {
    right: 20,
    top: 17,
    box: [0, -12, 15, 12],
    glyph: /* @__PURE__ */ hSvg(
      "polygon",
      {
        ...S,
        strokeWidth: 1.2,
        points: "0,0 15,0 15,-6 11,-3 11,-6 7,-3 7,-6 3,-3 3,-12 0,-12"
      }
    )
  },
  DistributionNetwork: {
    right: 20,
    top: 12,
    box: [-1, -5, 17, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("path", { d: "M1 -2 L14 -2 M1 2 L14 2" }), /* @__PURE__ */ hSvg("path", { d: "M4 -5 L-1 0 L4 5 M11 -5 L16 0 L11 5" }))
  },
  Material: {
    right: 12,
    top: 12,
    box: [-8, -7, 16, 14],
    glyph: /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("polygon", { points: "4,-7 -4,-7 -8,0 -5,7 4,7 8,0" }), /* @__PURE__ */ hSvg("path", { d: "M-2 -5 L-5.3 0.5 M-3.7 4.5 L3 4.5 M5 0.5 L2 -5" }))
  },
  // ---- motivation
  Stakeholder: {
    right: 21,
    top: 9,
    box: [0, 0, 15, 7],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: `${arc(0, 0, 8, 7, 90, 180)} L11 7 M3.5 0 L11 0` }), /* @__PURE__ */ hSvg("ellipse", { cx: "11.5", cy: "3.5", rx: "3.5", ry: "3.5" }))
  },
  Driver: {
    right: 21,
    top: 6,
    box: [-2, -2, 17, 17],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("g", { strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 13, 13, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(5, 5, 3, 3, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(6, 6, 1, 1, 0, 360) })), /* @__PURE__ */ hSvg("path", { d: "M-2 6.5 L15 6.5 M6.5 -2 L6.5 15 M0.5 0.5 L12.5 12.5 M0.5 12.5 L12.5 0.5" }))
  },
  Assessment: {
    right: 15,
    top: 6,
    box: [-3, 0, 11, 12],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "4", cy: "4", rx: "4", ry: "4" }), /* @__PURE__ */ hSvg("line", { x1: "2", y1: "7", x2: "-3", y2: "12" }))
  },
  Goal: {
    right: 20,
    top: 6,
    box: [0, 0, 13, 13],
    glyph: goalCircles
  },
  Outcome: {
    right: 25,
    top: 9,
    box: [0, -5, 18, 18],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, goalCircles, /* @__PURE__ */ hSvg("path", { d: "M6 7 L15.5 -2.5 M13 0 L14 -5 M13 0 L18 -1" }))
  },
  Principle: {
    right: 20,
    top: 6,
    box: [0, 0, 12, 14],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "12", height: "14", rx: "2", ry: "2" }), /* @__PURE__ */ hSvg("path", { d: "M5.5 2 L5.5 9 M6.5 2 L6.5 9 M5.5 10.5 L5.5 12.5 M6.5 10.5 L6.5 12.5" }))
  },
  Requirement: {
    right: 19,
    top: 8,
    box: [-4, 0, 16, 9],
    glyph: /* @__PURE__ */ hSvg("polygon", { ...S, points: "0,0 12,0 8,9 -4,9" })
  },
  Constraint: {
    right: 19,
    top: 8,
    box: [-4, 0, 16, 9],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("polygon", { points: "0,0 12,0 8,9 -4,9" }), /* @__PURE__ */ hSvg("line", { x1: "4", y1: "0", x2: "0", y2: "9" }))
  },
  Meaning: {
    right: 18,
    top: 8,
    box: [0, 0, 12, 9],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 8, 6, 60, 149) }), /* @__PURE__ */ hSvg("path", { d: arc(3, 0, 8, 6, -38, 157) }), /* @__PURE__ */ hSvg("path", { d: arc(0, 3, 6, 5, -41, -171) }), /* @__PURE__ */ hSvg("path", { d: arc(4, 2, 6, 6, 7, -136) }))
  },
  Value: {
    right: 20,
    top: 7,
    box: [0, 0, 14, 9],
    glyph: /* @__PURE__ */ hSvg("ellipse", { ...S, cx: "7", cy: "4.5", rx: "7", ry: "4.5" })
  },
  // ---- implementation & migration
  WorkPackage: {
    right: 18,
    top: 6,
    box: [0, 0, 15, 12],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: `${arc(0, 0, 9, 9, 340, 295)} M4.5 9 L11 9` }), /* @__PURE__ */ hSvg("path", { d: "M11 6 L15 9 L11 12 Z", fill: "currentColor", stroke: "none" }))
  },
  Deliverable: deliverableIcon,
  ImplementationEvent: eventIcon,
  Plateau: {
    right: 21,
    top: 13,
    box: [0, -6, 16, 6],
    glyph: /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 2 }, /* @__PURE__ */ hSvg("path", { d: "M0 0 L12 0 M2 -3 L14 -3 M4 -6 L16 -6" }))
  },
  Gap: {
    right: 18,
    top: 6,
    box: [-2, 0, 17, 13],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "6.5", cy: "6.5", rx: "6.5", ry: "6.5" }), /* @__PURE__ */ hSvg("path", { d: "M-2 5 L15 5 M-2 8 L15 8" }))
  },
  // ---- other
  Location: {
    right: 9,
    top: 20,
    box: [-5, -15, 10, 15],
    glyph: /* @__PURE__ */ hSvg("path", { ...S, d: `${arc(-5, -15, 10, 10, -20, 220)} L0 0 Z` })
  },
  Grouping: {
    right: 18,
    top: 6,
    box: [0, 0, 13, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "6", height: "3" }), /* @__PURE__ */ hSvg("rect", { x: "0", y: "3", width: "13", height: "7" }))
  },
  Junction: {
    right: 15,
    top: 6,
    box: [0, 0, 12, 12],
    glyph: /* @__PURE__ */ hSvg("circle", { "data-junction-icon": "dot", cx: "6", cy: "6", r: "4", fill: "currentColor", stroke: "none" })
  }
};
function NodeIcon({ type, width }) {
  const def = ARCHI_ICONS[type];
  if (!def) return null;
  return /* @__PURE__ */ hSvg("g", { transform: `translate(${width - def.right}, ${def.top})`, style: { pointerEvents: "none" } }, def.glyph);
}
function StandaloneIcon({ type, size = 15 }) {
  const def = ARCHI_ICONS[type];
  if (!def) return null;
  const [x, y, w, h] = def.box;
  const pad = 1.5;
  return /* @__PURE__ */ hSvg(
    "svg",
    {
      viewBox: `${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}`,
      width: size,
      height: size,
      preserveAspectRatio: "xMidYMid meet"
    },
    def.glyph
  );
}
export {
  ARCHI_ICONS,
  NodeIcon,
  StandaloneIcon
};
